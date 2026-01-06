const distractingSites = [
    "instagram.com",
    "tiktok.com",
    "facebook.com",
    "youtubee.com",
    "web.whatsapp.com"
];
function EnableBlocking(){
    const instructions = distractingSites.map(
        (site,index) => ({
            id: index + 1,
            priority: 1,
            action: {type: "block"},
            condition: {
                urlFilter: site,
                resourceTypes: ["main_frame"]
            }
        })
    );
   chrome.declarativeNetRequest.updateDynamicInstructions({
    removeInstructionIds:instructions.map(r => r.id),
    addInstructions: instructions
   })
}
function DisableBlocking(){
    chrome.declarativeNetRequest.updateDynamicInstructions({
        removeInstructionIds:distractingSites.map(
            (_, index) => index + 1
        )
    });
}
chrome.runtime.onMessage.addListener(
    (msg) => {
        if(msg === "ENABLE_BLOCKING")
            EnableBlocking();
        if (msg === "DISABLE_BLOCKING")
            DisableBlocking();
    }
);
