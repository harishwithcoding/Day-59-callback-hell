setTimeout(() => {
    // console.log("hello form 2 sec.");
}, 2000);

// function abcd(fn) {
//     setTimeout(() => {
//         fn();
//     }, 2000);
// }

// abcd(function () {
//     console.log("hello ji...");

// })

function abcd(fn) {
    fn(function (fn3) {
        fn3(function (fn4) {
            fn4();
        });
    });
}

abcd(function (fn2) {
    fn2(function (fn4) {
        fn4(function () {
            console.log("hello...");

        })
    });
})

function detailsLaao(address, cb) {
    setTimeout(() => {
        cb({ let: 2300, lon: 3450 })
    }, 3000);
}

detailsLaao("H-block neharu park", function (dets) {
    console.log(dets);
})