document.addEventListener("DOMContentLoaded", () => {
    const firmwareSelect = document.getElementById("firmware");
    const checkButton = document.getElementById("checkCompatibility");
    const result = document.getElementById("result");

    if (!firmwareSelect || !checkButton || !result || !Array.isArray(firmwareData)) {
        console.error("تعذر تحميل عناصر فاحص التوافق أو بيانات الإصدارات.");
        return;
    }

    const statusLabels = {
        stable: "مسار معروف ومستقر نسبيًا",
        supported: "توجد مسارات عامة منشورة",
        "needs-review": "يحتاج إلى مراجعة أدق",
        limited: "دعم محدود أو غير مستقر",
        advanced: "مسار متقدم ويتطلب تحققًا دقيقًا",
        experimental: "تجريبي / غير مستقر"
    };

    const statusClasses = {
        stable: "status-stable",
        supported: "status-supported",
        "needs-review": "status-review",
        limited: "status-limited",
        advanced: "status-advanced",
        experimental: "status-experimental"
    };

    firmwareData
        .slice()
        .sort((a, b) => a.version.localeCompare(b.version, "en", { numeric: true }))
        .forEach((item) => {
            const option = document.createElement("option");
            option.value = item.version;
            option.textContent = item.version;
            firmwareSelect.appendChild(option);
        });

    function addTextElement(parent, tagName, className, text) {
        const element = document.createElement(tagName);
        if (className) element.className = className;
        element.textContent = text;
        parent.appendChild(element);
        return element;
    }

    function showEmptyState(message) {
        result.replaceChildren();
        addTextElement(result, "p", "result-message", message);
    }

    function renderFirmware(item) {
        result.replaceChildren();
        result.className = `result ${statusClasses[item.status] || "status-review"}`;

        addTextElement(result, "p", "result-kicker", `Firmware ${item.version}`);
        addTextElement(result, "h3", "result-title", statusLabels[item.status] || "حالة غير محددة");
        addTextElement(result, "p", "result-summary", item.summary);

        addTextElement(result, "h4", "result-subtitle", "المسارات المذكورة في المراجع");
        const list = document.createElement("ul");
        list.className = "method-list";
        item.methods.forEach((method) => addTextElement(list, "li", "", method));
        result.appendChild(list);

        addTextElement(result, "p", "result-note", item.note);
        addTextElement(result, "p", "safety-note", "تنبيه: هذا فحص معلوماتي فقط. لم يتم تشغيل أي Exploit أو Payload.");

        const sourceArea = document.createElement("div");
        sourceArea.className = "source-links";
        firmwareSources.forEach((source) => {
            const link = document.createElement("a");
            link.href = source.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = source.label;
            sourceArea.appendChild(link);
        });
        result.appendChild(sourceArea);
    }

    checkButton.addEventListener("click", () => {
        const selectedVersion = firmwareSelect.value;
        if (!selectedVersion) {
            result.className = "result status-review";
            showEmptyState("يرجى اختيار إصدار PS4 أولًا.");
            return;
        }

        const item = firmwareData.find((entry) => entry.version === selectedVersion);
        if (!item) {
            result.className = "result status-review";
            showEmptyState("هذا الإصدار غير موجود في قاعدة البيانات المرجعية. لا يمكن استنتاج التوافق تلقائيًا.");
            return;
        }

        renderFirmware(item);
    });

    firmwareSelect.addEventListener("change", () => {
        if (firmwareSelect.value) {
            showEmptyState("تم اختيار الإصدار. اضغط «فحص التوافق» لعرض التفاصيل.");
        }
    });
});
