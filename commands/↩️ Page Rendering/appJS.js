/*CMD
  command: appJS
  help: 
  need_reply: 
  auto_retry_time: 
  folder: ↩️ Page Rendering
  answer: 
  keyboard: 
  aliases: 
  group: 
CMD*/

// secure user url
var userUrl = WebApp.getUrl({ command: "user.json" })

WebApp.render({
  template: "app.js",
  options: { userUrl: userUrl },
  mime_type: "text/javascript"
})
