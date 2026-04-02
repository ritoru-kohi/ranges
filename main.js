function initSlider(trackId, thumbId, fillId, valueId, initialValue = 0) {
    const track = document.getElementById(trackId);
    const thumb = document.getElementById(thumbId);
    const fill = document.getElementById(fillId);
    const valueSpan = document.getElementById(valueId);

    let isDragging = false;
    let currentValue = Math.min(100, Math.max(0, initialValue));

    function updateUI(value) {
        value = Math.min(100, Math.max(0, value));
        currentValue = value;
        valueSpan.textContent = Math.round(currentValue);
        thumb.style.left = currentValue + '%';
        fill.style.width = currentValue + '%';
    }

    function getValueFromMouse(clientX) {
        const rect = track.getBoundingClientRect();
        let percent = (clientX - rect.left) / rect.width * 100;
        return Math.min(100, Math.max(0, percent));
    }

    function onMouseMove(e) {
        if (!isDragging) return;
        updateUI(getValueFromMouse(e.clientX));
    }

    function onMouseUp() {
        isDragging = false;
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
    }

    thumb.addEventListener('mousedown', (e) => {
        e.preventDefault();
        isDragging = true;
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
        updateUI(getValueFromMouse(e.clientX));
    });

    track.addEventListener('click', (e) => {
        if (e.target === thumb) return;
        updateUI(getValueFromMouse(e.clientX));
    });

    thumb.ondragstart = () => false;
    updateUI(initialValue);
}

initSlider('track1', 'thumb1', 'fill1', 'value1', 0);
initSlider('track2', 'thumb2', 'fill2', 'value2', 50);