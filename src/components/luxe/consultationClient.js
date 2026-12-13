export async function getConsultationAvailability(signal) {
  const response = await fetch('/api/consultation/availability', { signal });
  if (!response.ok) throw new Error('Could not load consultation times.');
  return response.json();
}

export async function submitConsultation(lead) {
  const response = await fetch('/api/consultation', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(lead),
  });
  if (response.status === 409 || response.status === 422) {
    const { message } = await response.json();
    throw Object.assign(new Error(message), { status: response.status });
  }
  if (!response.ok) throw new Error('We could not save your consultation request. Please try again.');
  return response.json();
}
