
const form_data = document.getElementsByClassName("contact-form")[0];

form_data.addEventListener("submit", function(event){

    event.preventDefault(); /* 送信ボタンでページ遷移を止める */
    
    // Google提供Javascriptが読み込まれるまで待つ
    grecaptcha.ready(function(){/* grecaptcha.ready→Google提供 */
        
        // トークンの取得処理
        grecaptcha.execute("6LcjKh8uAAAAAJQHqMJ_TIGEGb1xfg1vVaTKDDGt",{ /* executeメソッド→Google提供メソッドでトークンを取得する */
            action: "submit" /* submitの実行があった時にサイトキー使ってトークン取得処理 */
        }).then(function(token){

            const formData = new FormData(form_data); /* フォームデータを取得する */

            formData.append("v3_token", token);

            const data = new URLSearchParams(formData); /* fetchでフォームデータを送れる形にする */

            fetch("https://script.google.com/macros/s/AKfycbwo5MdKGblwa101LxcPlZVxtDv9pr09NjZUXVBcMBZJtOIEAHtK-V6bn1qJWfxQP3tkqA/exec", {
                method: "POST",
                body: data
            })
            .then(response => {
                console.log("レスポンス取得", response);
                return response.text();
            })
            .then(result => {
                console.log("GASからの回答", result);
            })
            .catch(error => {
                console.error("通信エラー", error)
            })

            })

       


    })

       

});




