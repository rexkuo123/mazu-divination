// 北港朝天宮六十甲子籤詩資料
const divinations = [
    {
        number: "第一籤",
        type: "上上籤",
        poem: "天開地闢作良緣\n日吉時良萬事全\n若得此籤非小可\n人行忠正帝王宣",
        holyMeaning: "此籤大吉大利，凡事順遂，貴人相助，功名成就。",
        explanation: "天地開創，良緣天定。時機已到，萬事皆宜。得此上籤，前程似錦，只要行事正直，必能飛黃騰達。",
        details: {
            family: "興旺",
            marriage: "美滿",
            wealth: "大利",
            career: "高升",
            fame: "必中",
            health: "安康"
        }
    },
    {
        number: "第二籤",
        type: "上籤",
        poem: "鯤鵬展翅入雲霄\n萬里風雲一舉高\n若得貴人來指引\n前程萬里任逍遙",
        holyMeaning: "展翅高飛，前程遠大，貴人扶持，事業有成。",
        explanation: "如鯤鵬展翅，志向遠大。得貴人相助，事業將有大發展。把握機會，勇往直前。",
        details: {
            family: "和睦",
            marriage: "良緣",
            wealth: "漸進",
            career: "順利",
            fame: "有望",
            health: "平安"
        }
    },
    {
        number: "第三籤",
        type: "中籤",
        poem: "勸君耐守舊生涯\n把定心腸莫聽邪\n直待有人來指引\n那時財祿自然來",
        holyMeaning: "守舊為安，勿聽讒言，耐心等待，自有貴人。",
        explanation: "目前宜守不宜攻，堅持本心，不要輕信他人。時機未到，需要耐心等待，終會有貴人相助。",
        details: {
            family: "平順",
            marriage: "待時",
            wealth: "守舊",
            career: "穩定",
            fame: "未定",
            health: "小心"
        }
    },
    {
        number: "第四籤",
        type: "上籤",
        poem: "千年古鏡再重磨\n一日光輝似月華\n君子求謀逢貴助\n何愁不遇好親家",
        holyMeaning: "撥雲見日，重見光明，貴人相助，喜事臨門。",
        explanation: "如古鏡重磨，重現光輝。過去的困難將會解決，貴人出現，好事將至，婚姻美滿。",
        details: {
            family: "興旺",
            marriage: "大吉",
            wealth: "亨通",
            career: "成功",
            fame: "顯達",
            health: "康泰"
        }
    },
    {
        number: "第五籤",
        type: "中籤",
        poem: "一朝無事忽遭官\n也是門衰墳未安\n改換陰陽移禍福\n勸君莫作等閒看",
        holyMeaning: "小心官非，祖墳風水，宜行善事，化解災厄。",
        explanation: "可能會遇到官司或糾紛，需注意祖墳風水。多行善事，改變心態，可化險為夷。",
        details: {
            family: "不安",
            marriage: "阻礙",
            wealth: "小心",
            career: "謹慎",
            fame: "困難",
            health: "注意"
        }
    }
];

// 求籤功能
let isDrawing = false;

function startDrawing() {
    if (isDrawing) return;
    
    isDrawing = true;
    const drawButton = document.getElementById('drawButton');
    const resultArea = document.getElementById('resultArea');
    const stickAnimation = document.getElementById('stickAnimation');
    const resultContent = document.getElementById('resultContent');
    
    // 隱藏按鈕，顯示動畫
    drawButton.style.display = 'none';
    resultArea.style.display = 'block';
    stickAnimation.style.display = 'block';
    resultContent.style.display = 'none';
    
    // 模擬抽籤過程（2秒）
    setTimeout(() => {
        // 隨機選擇一支籤
        const randomIndex = Math.floor(Math.random() * divinations.length);
        const selectedDivination = divinations[randomIndex];
        
        // 顯示結果
        displayResult(selectedDivination);
        
        // 隱藏動畫，顯示結果
        stickAnimation.style.display = 'none';
        resultContent.style.display = 'block';
        
        isDrawing = false;
    }, 2000);
}

function displayResult(divination) {
    document.getElementById('stickTitle').textContent = divination.number;
    document.getElementById('fortuneType').textContent = divination.type;
    document.getElementById('poemText').textContent = divination.poem;
    document.getElementById('holyMeaning').textContent = divination.holyMeaning;
    document.getElementById('explanation').textContent = divination.explanation;
    
    document.getElementById('family').textContent = divination.details.family;
    document.getElementById('marriage').textContent = divination.details.marriage;
    document.getElementById('wealth').textContent = divination.details.wealth;
    document.getElementById('career').textContent = divination.details.career;
    document.getElementById('fame').textContent = divination.details.fame;
    document.getElementById('health').textContent = divination.details.health;
}

function resetDivination() {
    const drawButton = document.getElementById('drawButton');
    const resultArea = document.getElementById('resultArea');
    
    resultArea.style.display = 'none';
    drawButton.style.display = 'block';
    
    // 滾動到頂部
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 頁面載入完成後的初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('媽祖靈籤系統已載入');
    console.log('共有 ' + divinations.length + ' 支籤詩');
});

// Made with Bob
