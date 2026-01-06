chrome.runtime.sendMessage("ENABLE_BLOCKING");
window.addEventListener("beforeunload",()=>{
    chrome.runtime.sendMessage("DISABLE_BLOCKING");
});