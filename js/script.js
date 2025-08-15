document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("form");
    const input = document.getElementById("country");
    const resetBtn = document.getElementById("resetBtn");
    const statusEl = document.getElementById("status");
    const results = document.getElementById("results");

    function setStatus(text = "", type = "") {
        statusEl.textContent = text;
        statusEl.className = "msg" + (type ? " " + type : "");
    }

    function clearResults() {
        results.innerHTML = "";
    }

    function buildTable(data) {
        const table = document.createElement("table");
        const thead = document.createElement("thead");
        const tbody = document.createElement("tbody");

        const headRow = document.createElement("tr");
        ["№", "Назва", "Країна", "Домени", "Сайти"].forEach(text => {
            const th = document.createElement("th");
            th.textContent = text;
            headRow.appendChild(th);
        });
        thead.appendChild(headRow);

        data.forEach((uni, index) => {
            const tr = document.createElement("tr");

            // #
            const tdIndex = document.createElement("td");
            tdIndex.textContent = index + 1;
            tr.appendChild(tdIndex);

            // Назва
            const tdName = document.createElement("td");
            tdName.textContent = uni.name;
            tr.appendChild(tdName);

            // Країна
            const tdCountry = document.createElement("td");
            tdCountry.textContent = uni.country;
            tr.appendChild(tdCountry);

            // Домени
            const tdDomains = document.createElement("td");
            tdDomains.textContent = uni.domains.join(", ");
            tr.appendChild(tdDomains);

            // Сайти
            const tdWebPages = document.createElement("td");
            uni.web_pages.forEach(url => {
                const a = document.createElement("a");
                a.href = url;
                a.target = "_blank";
                a.textContent = url;
                tdWebPages.appendChild(a);
                tdWebPages.appendChild(document.createElement("br"));
            });
            tr.appendChild(tdWebPages);

            tbody.appendChild(tr);
        });

        table.appendChild(thead);
        table.appendChild(tbody);
        return table;
    }

    async function handleSubmit(e) {
        e.preventDefault();
        clearResults();

        const country = input.value.trim();
        if (!country) {
            setStatus("Введіть країну латиницею", "error");
            return;
        }

        setStatus("Завантаження...", "info");

        try {
            const res = await fetch(`http://universities.hipolabs.com/search?country=${encodeURIComponent(country)}`);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);

            const data = await res.json();

            if (data.length === 0) {
                setStatus("Нічого не знайдено", "error");
                return;
            }

            results.appendChild(buildTable(data));
            setStatus(`Знайдено ${data.length} університетів`, "ok");
        } catch (err) {
            setStatus(`Помилка: ${err.message}`, "error");
        }
    }

    function handleReset() {
        input.value = "";
        clearResults();
        setStatus("");
        input.focus();
    }

    form.addEventListener("submit", handleSubmit);
    resetBtn.addEventListener("click", handleReset);
});