const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

const destinationSelect = document.getElementById('destinationSelect');
const styleSelect = document.getElementById('styleSelect');
const packageCards = [...document.querySelectorAll('.package-card')];
const emptyState = document.getElementById('emptyState');

function filterPackages() {
  const destination = destinationSelect.value;
  const style = styleSelect.value;
  let count = 0;
  packageCards.forEach(card => {
    const matches = (!destination || card.dataset.destination === destination) &&
                    (!style || card.dataset.style === style);
    card.hidden = !matches;
    if (matches) count++;
  });
  emptyState.hidden = count > 0;
}
document.getElementById('searchPackages').addEventListener('click', filterPackages);
destinationSelect.addEventListener('change', filterPackages);
styleSelect.addEventListener('change', filterPackages);

document.querySelectorAll('[data-book]').forEach(link => {
  link.addEventListener('click', () => {
    const packageName = link.dataset.book;
    const destination = document.getElementById('formDestination');
    const option = [...destination.options].find(item => packageName.toLowerCase().includes(item.value.toLowerCase()));
    if (option) destination.value = option.value;
  });
});

const dateInput = document.getElementById('travelDate');
const today = new Date();
dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split('T')[0];

document.getElementById('bookingForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Travel enquiry - ${form.get('destination')}`);
  const body = encodeURIComponent(
    `Hello DestinationPlaces,\\n\\nI would like to enquire about a trip.\\n\\n` +
    `Name: ${form.get('name')}\\nEmail: ${form.get('email')}\\n` +
    `Destination: ${form.get('destination')}\\nTravellers: ${form.get('travellers')}\\n` +
    `Preferred date: ${form.get('date') || 'Flexible'}\\n` +
    `Message: ${form.get('message') || 'No additional details'}\\n\\nThank you.`
  );
  document.getElementById('formStatus').textContent = 'Your email draft is being opened. Review it and press Send to submit your enquiry.';
  window.location.href = `mailto:suhanisadgar2228@gmail.com?subject=${subject}&body=${body}`;
});

document.getElementById('year').textContent = new Date().getFullYear();
