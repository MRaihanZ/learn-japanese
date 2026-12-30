use tauri::webview::{NewWindowResponse, WebviewWindowBuilder};
use tauri_plugin_opener::OpenerExt;

fn is_external_http_url(url: &tauri::Url) -> bool {
    if url.scheme() != "http" && url.scheme() != "https" {
        return false;
    }

    !matches!(
        url.host_str(),
        Some("tauri.localhost") | Some("localhost") | Some("127.0.0.1") | Some("[::1]")
    )
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .setup(|app| {
            let window_config = app
                .config()
                .app
                .windows
                .first()
                .expect("main window config must be defined in tauri.conf.json")
                .clone();

            let nav_handle = app.handle().clone();
            let new_win_handle = app.handle().clone();

            WebviewWindowBuilder::from_config(app.handle(), &window_config)?
                .on_navigation(move |url| {
                    if is_external_http_url(url) {
                        let _ = nav_handle.opener().open_url(url.as_str(), None::<&str>);
                        return false;
                    }
                    true
                })
                .on_new_window(move |url, _features| {
                    if is_external_http_url(&url) {
                        let _ = new_win_handle.opener().open_url(url.as_str(), None::<&str>);
                    }
                    NewWindowResponse::Deny
                })
                .build()?;

            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running Kana Quiz desktop application");
}
