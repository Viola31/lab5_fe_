document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('dataForm');
    const resultsOutput = document.getElementById('results-output');

    const regexPatterns = {
        fullName: /^[А-ЯІЇЄ][а-яіїє']+ [А-ЯІЇЄ]\.[А-ЯІЇЄ]\.$/,
        group: /^[А-ЯІЇЄ]{2}-\d{2}$/,
        variant: /^\d{1,2}$/,
        phone: /^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/,
        idCard: /^[А-ЯІЇЄ]{2} №\d{6}$/
    };

    if (form) {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const inputs = form.querySelectorAll('input');
            let isFormValid = true;
            let validData = [];
            inputs.forEach(input => input.classList.remove('error'));
            resultsOutput.innerHTML = '';
            inputs.forEach(input => {
                const id = input.id;
                const value = input.value;
                const regex = regexPatterns[id];
                const label = document.querySelector(`label[for=${id}]`).innerText;
                if (regex && regex.test(value)) {
                    validData.push({ label: label, value: value });
                } else if (regex) {
                    input.classList.add('error');
                    isFormValid = false;
                }
            });
            if (isFormValid) {
                let resultsHTML = '';
                validData.forEach(item => {
                    resultsHTML += `<p><strong>${item.label}</strong> ${item.value}</p>`;
                });
                resultsOutput.innerHTML = resultsHTML;
            }
        });
    }


    const tableContainer = document.getElementById('table-container');
    const colorPicker = document.getElementById('colorPicker');
    const myVariant = 28;

    function getRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    const table = document.createElement('table');
    let cellNumber = 1;

    for (let i = 0; i < 6; i++) {
        const row = document.createElement('tr');
        for (let j = 0; j < 6; j++) {
            const cell = document.createElement('td');
            cell.textContent = cellNumber;

            if (cellNumber === myVariant) {
                cell.addEventListener('mouseover', () => {
                    cell.style.backgroundColor = getRandomColor();
                });

                cell.addEventListener('click', () => {
                    cell.style.backgroundColor = colorPicker.value;
                });

                cell.addEventListener('dblclick', () => {
                    const allRows = table.getElementsByTagName('tr');
                    for (let rowIndex = i; rowIndex < allRows.length; rowIndex++) {
                        const cellsInRow = allRows[rowIndex].getElementsByTagName('td');
                        for (let colIndex = j; colIndex < cellsInRow.length; colIndex++) {
                            cellsInRow[colIndex].style.backgroundColor = colorPicker.value;
                        }
                    }
                });
            }

            row.appendChild(cell);
            cellNumber++;
        }
        table.appendChild(row);
    }

    if (tableContainer) {
        tableContainer.appendChild(table);
    }
});