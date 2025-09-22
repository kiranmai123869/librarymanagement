export const BASEURL = "http://localhost:8080/";

export function callApi(reqmethod, url, data, responseHandler){
    let option;
    if(reqmethod === "GET" || reqmethod === "DELETE")
        option = { method: reqmethod, headers: { 'Content-Type': 'application/json' } };
    else
        option = { method: reqmethod, headers: { 'Content-Type': 'application/json' }, body: data };

    fetch(url, option)
        .then(response => {
            if(!response.ok) throw new Error(response.status + " " + response.statusText);
            return response.text();
        })
        .then(data => responseHandler(data))
        .catch(error => alert(error));
}

export function setSession(sesname, sesvalue, exphours) {
    let D = new Date();
    D.setTime(D.getTime() + exphours * 3600000);
    document.cookie = sesname + "=" + sesvalue + ";expires=" + D.toUTCString() + ";path=/;secure";
}

export function getSession(sesname) {
    const decodedCookie = decodeURIComponent(document.cookie);
    const cookieData = decodedCookie.split(';');
    for (let x of cookieData)
        if (x.includes(sesname)) return x.substring(x.indexOf(sesname) + sesname.length + 1);
    return "";
}