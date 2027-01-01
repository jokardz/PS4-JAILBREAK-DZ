document.addEventListener("DOMContentLoaded", () => {
    const firmwareSelect = document.getElementById("firmware");
    const startButton = document.getElementById("startJailbreak");
    const result = document.getElementById("result");

    if (!firmwareSelect || !startButton || !result) {
        console.error("عناصر واجهة الموقع غير موجودة.");
        return;
    }

    firmwareData.forEach(item => {
        const option = document.createElement("option");
        option.value = item.version;
        option.textContent = item.version;
        firmwareSelect.appendChild(option);
    });

    startButton.addEventListener("click", () => {
        const version = firmwareSelect.value;

        if (!version) {
            result.textContent = "يرجى اختيار إصدار PS4 أولاً.";
            return;
        }

        const firmware = firmwareData.find(
            item => item.version === version
        );

        if (!firmware) {
            result.textContent = "الإصدار غير موجود في قائمة النظام.";
            return;
        }

        if (version === "11.50") {
            result.textContent =
                "الإصدار 11.50: توجد ملفات مرجعية لمسار Slopkit. " +
                "لكن التوافق لم يتم التحقق منه عملياً على الجهاز. " +
                "لن يتم تشغيل أي ملف تلقائياً.";
            return;
        }

        if (firmware.status !== "verified") {
            result.textContent =
                "الإصدار " + version +
                ": التوافق لا يزال قيد التحقق التقني.";
            return;
        }

        result.textContent =
            "تم التحقق من معلومات التوافق للإصدار " + version +
            ". لا توجد عملية تشغيل تلقائية.";
    });
});