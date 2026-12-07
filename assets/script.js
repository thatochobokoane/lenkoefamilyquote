// Interactive Enhancements — The Fruits and the Roots Proposal

document.addEventListener('DOMContentLoaded', () => {
  // 1. Live 2026 Reflection Plaque Preview
  const reflectionInput = document.getElementById('reflectionInput');
  const reflectionPreview = document.getElementById('reflectionPreview');
  const defaultQuote =
    '“2026 was the year the roots held steady while the harvest multiplied—reminding us that every enterprise exists to strengthen the home that built us.”';

  if (reflectionInput && reflectionPreview) {
    reflectionInput.addEventListener('input', (e) => {
      const val = e.target.value.trim();
      reflectionPreview.textContent = val ? `“${val}”` : defaultQuote;
    });
  }

  // 2. Booking Confirmation Modal & Dynamic WhatsApp / Email Links
  const modal = document.getElementById('confirmModal');
  const openBtn = document.getElementById('openConfirmModal');
  const closeBtn = document.getElementById('closeConfirmModal');
  const dateInput = document.getElementById('preferredDate');
  const whatsappLink = document.getElementById('whatsappLink');
  const emailLink = document.getElementById('emailLink');

  const updateLinks = () => {
    const selectedDate = dateInput && dateInput.value ? ` on ${dateInput.value}` : '';
    const message = encodeURIComponent(
      `Good day First Take & UNINTERRUPTED. On behalf of Mr Katleho Lenkoe, we would like to confirm Stage 01: The Family & Executive Photoshoot (Quotation Ref: FT-KL-2026, Total M6,090 / Deposit M3,045)${selectedDate}.`
    );
    const subject = encodeURIComponent('Confirmation: The Fruits and the Roots — Stage 01 (Ref: FT-KL-2026)');

    if (whatsappLink) {
      whatsappLink.href = `https://wa.me/26663282408?text=${message}`;
    }
    if (emailLink) {
      emailLink.href = `mailto:thefirsttakels@gmail.com?subject=${subject}&body=${message}`;
    }
  };

  if (openBtn && modal) {
    openBtn.addEventListener('click', () => {
      updateLinks();
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    });
  }

  if (dateInput) {
    dateInput.addEventListener('change', updateLinks);
  }
});
