const cards =document.querySelectorAll('.card');
const toast =document.getElementById('toast');
cards.forEach(card => {
    card.addEventListener('click',()=>{
const serviceName = card.querySelector('h3').textContent;
        
        const orderMessage = `السلام عليكم لمحة، حاب أطلب تصميم: ${serviceName} ✨`;

        navigator.clipboard.writeText(orderMessage).then(() => {
            showToast(`تم نسخ رسالة طلب "${serviceName}"! الصقها في إنستغرام`);
        });
    });
});
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');

   
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}