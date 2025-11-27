document.addEventListener('DOMContentLoaded', function() {

    const actionButton = document.getElementById('getTitleBtn');
    const displayArea = document.getElementById('title');
    actionButton.addEventListener('click', function() {
        chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
            const currentTab = tabs[0];
            displayArea.textContent = currentTab.title;
        });
    });
});