package com.ibfix.odhazaza;

import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import androidx.core.content.FileProvider;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/** Downloads the APK of a newer GitHub Release and opens the system installer. Only files from this game's own releases are accepted. */
@CapacitorPlugin(name = "ApkUpdater")
public class ApkUpdaterPlugin extends Plugin {
    private static final String ALLOWED_PREFIX = "https://github.com/israelb014/od-hazaza/releases/download/";

    private File waiting; // downloaded, but the system has not allowed installs from the game yet

    private volatile boolean busy = false;

    @PluginMethod
    public void downloadAndInstall(final PluginCall call) {
        final String url = call.getString("url");
        if (url == null || !url.startsWith(ALLOWED_PREFIX) || !url.endsWith(".apk")) {
            call.reject("bad url");
            return;
        }
        if (busy) { // a second tap while downloading
            call.resolve();
            return;
        }
        busy = true;
        new Thread(() -> {
            try {
                File dir = new File(getContext().getCacheDir(), "updates");
                if (!dir.exists() && !dir.mkdirs()) throw new IOException("cannot create folder");
                File out = new File(dir, url.substring(url.lastIndexOf('/') + 1));
                if (out.isFile()) { // already downloaded in full
                    getActivity().runOnUiThread(() -> { openInstaller(out); call.resolve(); });
                    return;
                }
                File[] old = dir.listFiles();
                if (old != null) for (File f : old) f.delete();
                File part = new File(dir, "part");
                HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
                c.setInstanceFollowRedirects(true);
                c.setConnectTimeout(15000);
                c.setReadTimeout(30000);
                int code = c.getResponseCode();
                if (code != 200) throw new IOException("HTTP " + code);
                int want = c.getContentLength();
                try (InputStream in = c.getInputStream(); FileOutputStream os = new FileOutputStream(part)) {
                    byte[] buf = new byte[65536];
                    int n, shown = 0;
                    long got = 0;
                    while ((n = in.read(buf)) > 0) {
                        os.write(buf, 0, n);
                        got += n;
                        int percent = want > 0 ? (int) (got * 100 / want) : 0;
                        if (percent >= shown + 5) {
                            shown = percent;
                            notifyListeners("progress", new JSObject().put("percent", percent));
                        }
                    }
                } finally {
                    c.disconnect();
                }
                if ((want > 0 && part.length() != want) || !part.renameTo(out)) throw new IOException("incomplete download");
                getActivity().runOnUiThread(() -> openInstaller(out));
                call.resolve();
            } catch (Exception e) {
                call.reject(e.getMessage() == null ? "download failed" : e.getMessage());
            } finally {
                busy = false;
            }
        }).start();
    }

    private boolean mayInstall() {
        return Build.VERSION.SDK_INT < Build.VERSION_CODES.O || getContext().getPackageManager().canRequestPackageInstalls();
    }

    private void openInstaller(File apk) {
        waiting = mayInstall() ? null : apk;
        Uri uri = FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", apk);
        Intent i = new Intent(Intent.ACTION_VIEW);
        i.setDataAndType(uri, "application/vnd.android.package-archive");
        i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
        getContext().startActivity(i);
    }

    /** Back from the "allow this source" settings page: carry on with the install, once. */
    @Override
    protected void handleOnResume() {
        super.handleOnResume();
        File apk = waiting;
        if (apk == null || !mayInstall()) return;
        waiting = null;
        openInstaller(apk);
    }
}
