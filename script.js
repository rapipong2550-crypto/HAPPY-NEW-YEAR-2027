const stage = document.getElementById('envelopeStage');
const openButton = document.getElementById('openLetter');
const feedback = document.getElementById('feedback');
const toast = document.getElementById('toast');
let isOpen = false;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2600);
}
function openLetter() {
  isOpen = !isOpen;
  stage.classList.toggle('open', isOpen);
  openButton.setAttribute('aria-expanded', String(isOpen));
  openButton.innerHTML = isOpen
    ? '<span>✉</span> ปิดซองจดหมาย <b>↙</b>'
    : '<span>✉</span> เปิดซองจดหมาย <b>↗</b>';
  showToast(isOpen ? 'เปิดซองจดหมายแล้ว' : 'ปิดซองจดหมายแล้ว');
}
openButton.addEventListener('click', openLetter);

document.getElementById('copyText').addEventListener('click', async () => {
  const text = document.getElementById('letterText').innerText +
    '\\n\\nสวัสดีปีใหม่ 2570 ด้วยความเคารพและปรารถนาดีอย่างยิ่ง\\nจากใจ\\nเจ้นท์';
  try {
    await navigator.clipboard.writeText(text);
    showToast('คัดลอกข้อความจดหมายเรียบร้อยแล้ว');
  } catch (error) {
    const area = document.createElement('textarea');
    area.value = text; document.body.appendChild(area); area.select();
    document.execCommand('copy'); area.remove();
    showToast('คัดลอกข้อความแล้ว');
  }
});

document.getElementById('shareSite').addEventListener('click', async () => {
  const shareData = { title: 'สวัสดีปีใหม่ 2570 | New Year Greeting', text: 'ส่งความปรารถนาดีเนื่องในวาระดิถีขึ้นปีใหม่ 2570', url: location.href };
  if (navigator.share) {
    try { await navigator.share(shareData); } catch (error) { if (error.name !== 'AbortError') showToast('ไม่สามารถแชร์ได้ในขณะนี้'); }
  } else {
    try { await navigator.clipboard.writeText(location.href); showToast('คัดลอกลิงก์เว็บไซต์แล้ว นำไปส่งต่อได้เลย'); }
    catch (error) { showToast('คัดลอก URL จากแถบที่อยู่ของเบราว์เซอร์ได้เลย'); }
  }
});
document.getElementById('printLetter').addEventListener('click', () => window.print());

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.nav-link').forEach(item => item.classList.remove('active'));
    link.classList.add('active');
  });
});
// The envelope can also be clicked directly to toggle its opening animation.
stage.addEventListener('click', (event) => {
  if (event.target.closest('.envelope')) openLetter();
});
