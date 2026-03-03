document.getElementById('checkBtn').addEventListener('click', async() => {
    //현재 탭에서 스크립트 실행
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true});

    chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => {
            const img = document.querySelector('img.TgO1N1wWTm');
            // console.log(img);
            // console.log(img.src);
            const price = document.querySelector('.Xu9MEKUuIo .e1DMQNBPJ_').innerText;
            return {
                img: img ? img.src: "이미지를 찾지 못했습니다.",
                price: price ? price : "가격을 찾을 수 없음"
            };
        }
    }, (injectionResult) => {
        if (!injectionResult || !injectionResult[0].result) return;
        const result = injectionResult[0].result;
        // console.log(url);
        document.getElementById('result').innerHTML = `
            ${result.img ? `<img src="${result.img}" width="100%">` : `<p>이미지 없음</p>`}
            ${result.price ? `<div>상품 가격: ${result.price}원</div>`: `<p>가격 없음</p>`}
            `;
    });
});