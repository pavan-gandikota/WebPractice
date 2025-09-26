const num = 100;

let promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        if (num == 10) {
            resolve("Yes num is 10");
        }
        else {
            reject("No num is not 10");
        }
    }, 2000)
})

async function checkNum() {
    try{
        let msg = await promise;
        console.log(msg);
    }
    catch(error){
        console.error(error);
    }
}

checkNum();
