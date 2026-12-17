const saveFlashcardBtn = document.getElementById('saveFlashcardBtn');
const toast=document.getElementById('toast');

let flashcards = JSON.parse(localStorage.getItem('flashcards')) || [];

saveFlashcardBtn.addEventListener('click', saveFlashcard);

function saveFlashcard() {
    const title=document.getElementById('flashcardTitle').value.trim();
    const front=document.getElementById('flashcardFront').value.trim();
    const back=document.getElementById('flashcardBack').value.trim();

    if(!title || !front || !back){
        showToast('Please fill in all fields');
        return;
    }

    const newFlashcard = {
        id: Date.now().toString(),
        title,
        front,
        back,
        createdAt: new Date().toISOString()
    };

    flashcards.push(newFlashcard);
    saveToLocalStorage();
    clearForm();
    showToast("Flashcard saved successfully!","success");
}

function saveToLocalStorage(){

}

function showToast(message, type=""){
    toast.textContent=message;
    toast.className = 
}