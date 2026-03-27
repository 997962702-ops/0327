document.addEventListener("DOMContentLoaded", () => {
    // 1. 產生專業技能的圓弧 (SVG)
    const skills = document.querySelectorAll(".list-skill li");
    skills.forEach(skill => {
        const percent = skill.getAttribute("data-percent");
        const radius = 25;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (percent / 100) * circumference;

        const svgHtml = `
            <svg class="circle-svg">
                <circle class="circle-bg" cx="30" cy="30" r="${radius}"></circle>
                <circle class="circle-progress" cx="30" cy="30" r="${radius}" 
                        style="stroke-dasharray: ${circumference}; stroke-dashoffset: ${offset};"></circle>
            </svg>
            <div>${skill.innerText}</div>
        `;
        skill.innerHTML = svgHtml;
    });

    // 2. 產生程式技能的長條圖
    const programs = document.querySelectorAll(".listProgram li");
    programs.forEach(prog => {
        const score = prog.getAttribute("data-score");
        const label = prog.innerText;
        prog.innerText = ""; // 清空文字重新排版
        
        const labelSpan = document.createElement("span");
        labelSpan.style.width = "100px";
        labelSpan.innerText = label;

        const barContainer = document.createElement("div");
        barContainer.className = "bar-container";
        
        const barFill = document.createElement("div");
        barFill.className = "bar-fill";
        
        prog.appendChild(labelSpan);
        prog.appendChild(barContainer);
        barContainer.appendChild(barFill);

        // 動畫效果
        setTimeout(() => {
            barFill.style.width = score + "%";
        }, 200);
    });
});
document.addEventListener("DOMContentLoaded", () => {
    // --- 專業技能：圓弧 + 中間百分比 ---
    const skills = document.querySelectorAll(".list-skill li");
    
    skills.forEach(skill => {
        const percent = skill.getAttribute("data-percent");
        const label = skill.querySelector("span").innerText;
        const radius = 30; // 半徑
        const circumference = 2 * Math.PI * radius; // 周長
        
        // 清除原本的 span，重新構建內部 HTML
        skill.innerHTML = `
            <div class="circle-container">
                <svg class="circle-svg">
                    <circle class="circle-bg" cx="35" cy="35" r="${radius}"></circle>
                    <circle class="circle-progress" cx="35" cy="35" r="${radius}" 
                            style="stroke-dasharray: ${circumference}; stroke-dashoffset: ${circumference};">
                    </circle>
                </svg>
                <div class="skill-number">${percent}%</div>
            </div>
            <div class="skill-label">${label}</div>
        `;

        // 啟動動畫
        const progressCircle = skill.querySelector(".circle-progress");
        setTimeout(() => {
            const offset = circumference - (percent / 100) * circumference;
            progressCircle.style.strokeDashoffset = offset;
        }, 100);
    });

    // --- 程式技能：水平長條圖 ---
    const programs = document.querySelectorAll(".listProgram li");
    programs.forEach(prog => {
        const score = prog.getAttribute("data-score");
        const name = prog.innerText;
        
        prog.innerHTML = `
            <span style="width: 100px; font-size: 14px;">${name}</span>
            <div class="bar-container" style="flex:1; height:8px; background:rgba(255,255,255,0.1); border-radius:4px; margin-left:10px; overflow:hidden;">
                <div class="bar-fill" style="height:100%; background:#e74c3c; width:0; transition: width 1.2s ease-in-out;"></div>
            </div>
        `;

        setTimeout(() => {
            prog.querySelector(".bar-fill").style.width = score + "%";
        }, 300);
    });
});