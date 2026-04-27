const WIKI_TEXT = `The Scrolls are fragments of creation from outside time and space. They have been variously described as "bits of the divine made substance" with no author, "gods-built/created", "blasphemies" which "the gods would fear to tamper with", and as points of light in a knowledgeless void. They are also said to be indestructible. While many Scrolls that have been collected are small enough to be held by two hands, it is suggested that the Scrolls can also reach enormous sizes, with the smooth cylindrical metal core of the Adamantine Tower itself said to be a container for a massive Elder Scroll.

The term "Aedric Prophecies" is disputed by some scholars, and the Moth Sister Terran Arminus asserts that "prophecy" is an inaccurate word for what amounts to a side-effect of the Scrolls' intrinsic nature. According to her, the Scrolls are "woven into" the future, "as well as the present, and the past, and every other aspect of this reality we call the Mundus". Like the Scrolls themselves, the prophecies within are not created, but rather have always been and will always be.  While any connection the Scrolls have to the Aedra are still unclear, the Scrolls are in no way fragments of Aka.

While it is impossible for magic to affect the contents of an Elder Scroll that has come to pass, the Ayleid king Valentis developed an incantation which binds his brother to a specific future described in an Elder Scroll. It is uncertain whether this incantation causes the future in the scroll to come to pass immediately, or if the scroll's contents and Celemaril truly become bound together in some way. The dragon Shulkunaak explains that the Scrolls can affect all possible futures. The scholar Urag gro-Shub claimed that the Scrolls are a reflection of all possible futures and pasts, and that even falsehoods one might read within them are true.

According to the dragon Paarthurnax, the Scrolls do not exist, yet always have existed. He believed that the Last Dragonborn's carrying of an Elder Scroll was irrefutable proof that the Last Dragonborn was Doom-Driven, blessed by Akatosh, and had the "very bones of the earth" at their disposal.

The Cult of the Ancestor Moth believes that the contents of the Elder Scrolls "exceed even the gods, both aedra and daedra." The Cult implies some connection between the Scrolls and the "dissipated" souls of mortals, claiming that both exist in a state where time is irrelevant. The Moth Priest Dexion Evicus insists that the Scrolls "have a mind of their own", and can appear, disappear, and allow themselves to be read at will. The Scrolls cannot be reliably counted at all, because their number is not fixed.

The scholar Septimus Signus, who is claimed to have been driven mad by the Scrolls, argues to the contrary that the knowledge Scrolls grant "is a passing awareness when compared to the encompassing mind of divinity." He similarly claims that the Scrolls see "left and right in the stream of time. The future and past are as one: Sometimes they even look up. What do they see then? What if they dive in? Then the madness begins." He also was the author of a book titled Ruminations on the Elder Scrolls, a "philosophical view" on their role.

Some texts accredit Mnemo-Li with collecting "all the songs" made by mortals and the keeping of the Elder Scrolls.`;

function displayWikiText() {
    const outputElement = document.getElementById("text-content");
    outputElement.textContent = WIKI_TEXT;
}

function showError(msg) {
    $('#error-message').text(msg).show();
}

function clearError() {
    $('#error-message').hide().text('');
}

$("#transformButton").click(function() {
    const textContent = document.getElementById("text-content");
    const selectedText = window.getSelection();
    if (!selectedText || selectedText.isCollapsed || !textContent.contains(selectedText.anchorNode) || !textContent.contains(selectedText.focusNode)) {
        showError("Please select some text within the text area to transform.");
        return;
    }

    clearError();

    $.ajax({
        url: '/api/transform',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({ text: selectedText.toString() }),
        success: function(response) {
            // Replace the selected text with the transformed text
            const range = selectedText.getRangeAt(0);
            range.deleteContents();
            const span = document.createElement('span');
            span.textContent = response.transformedText;
            span.style.backgroundColor = response.randomColor;
            range.insertNode(span);
    },
        error: function(xhr, status, error) {
            showError("An error occurred while transforming the text. Please try again.");
        }
    });
});

$(document).ready(function() {
    displayWikiText();
})