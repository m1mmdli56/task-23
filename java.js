/* 
🔹 If-Else üzrə tapşırıqlar (10 ədəd)

1.İstifadəçinin daxil etdiyi ədədin müsbət, mənfi və ya sıfır olduğunu yoxla.

2.İstifadəçinin daxil etdiyi ədədin cüt və ya tək olduğunu yoxla.

3.3 ədəd daxil edilsin, ən böyüyünü tap.

4.İstifadəçi yaşını daxil etsin, əgər 18-dən böyükdürsə “icazə verilir”, əks halda “qadağandır” yaz.

5.İmtahandan alınan balı daxil et, 50-dən yuxarıdırsa keçdi, yoxdursa qaldı.

6.2 ədəd daxil et, hansının böyük olduğunu yaz.

7.Havanın temperaturunu daxil et. 0-dan aşağıdırsa “soyuq”, 0-25 arası “normal”, 25-dən yuxarıdırsa “isti” yaz.

8.İstifadəçi daxil etdiyi şifrə düzgün olsa “xoş gəldiniz”, səhv olsa “yenidən cəhd edin” yaz.

9.Bir ədəd daxil et, həm 2-yə, həm də 3-ə bölünürsə “uyğundur”, əks halda “uyğun deyil” yaz.

10.Daxil edilən ilin uzun il (leap year) olub olmadığını yoxla.

🔹 Switch-Case üzrə tapşırıqlar (10 ədəd)

1.İstifadəçi 1-dən 7-yə qədər rəqəm daxil etsin, günün adını çıxart (1 – Bazar ertəsi, 7 – Bazar).

2.1-dən 12-yə qədər rəqəm daxil etsin, ayın adını çıxart.

3.Kalkulyator: 2 ədəd və operator (+, -, *, /) daxil et, nəticəni çıxart.

4.Həftənin iş günü və ya istirahət günü olduğunu yaz (1-5 iş günü, 6-7 istirahət).

5.İstifadəçi rəqəm daxil edir: 5 → “beş”, 10 → “on”, 15 → “on beş” (digərləri üçün “tapılmadı”).

6.Rəqəmin cüt və ya tək olduğunu switch ilə yoxla.

7.Qiymətləndirmə: A, B, C, D, F simvollarına uyğun mesaj çıxart.

8.Fəsillər: 1 – Yaz, 2 – Yay, 3 – Payız, 4 – Qış.

9.İstifadəçi ölkə kodu (+994, +90, +7) daxil etsin, ölkənin adını çıxartsın.

10.Bir rəqəm daxil etsin, switch ilə faktorialın yalnız kiçik halları (1, 2, 3, 4, 5) hesablanıb yazılsın.

🔹 Məntiqi Operatorlarla tapşırıqlar (10 ədəd)

1.İstifadəçi yaşı və vəsiqəsi olub-olmamasını daxil etsin. 18+ və vəsiqəsi varsa “icazə verilir”, yoxdursa “qadağandır”.

2.Ədəd 10-dan böyük və 50-dən kiçikdirsə “aralıqdadır”, əks halda “deyil”.

3.Ədəd həm 2-yə, həm 5-ə bölünürsə “true”, əks halda “false”.

4.İstifadəçi həm parol, həm də login düzgün daxil edibsə “xoş gəldiniz”, biri səhvdirsə “yenidən cəhd edin”.

5.Havanın temperaturu 15–30 arasıdırsa və yağış yağmırsa “gəzintiyə uyğundur”.

6.Ədəd ya 3-ə bölünür, ya da 7-yə bölünürsə “uyğundur”.

7.Ədəd 100-dən böyük və ya mənfidirsə “xüsusi aralıq”.

8.İstifadəçi daxil etdiyi 3 ədədin hamısı müsbətdirsə “hamısı müsbət”, əks halda “deyil”.

9.Ədəd həm 2-yə, həm də 3-ə bölünür, amma 5-ə bölünmürsə “uyğundur”.

10.İstifadəçi həm yaşını, həm balını daxil etsin. Yaşı 18+, balı isə 60+ olarsa qəbul olunsun.
*/

//---------------------------------------------------------------------------------------------------------
// 1
// let num = parseInt(prompt("Ədəd daxil edin:"));

// if (num > 0) {
//   console.log("Ədəd müsbətdir.");
// } else if (num < 0) {
//   console.log("Ədəd mənfidir.");
// } else {
//   console.log("Ədəd sıfırdır.");
// }

//---------------------------------------------------------------------------------------------------------

// 2
// let num = parseInt(prompt("Ədəd daxil edin:"));

// if (num % 2) {
//   console.log("tək");
// } else {
//   console.log("cüt");
// }

//---------------------------------------------------------------------------------------------------------

// 3

// let a = parseInt(prompt("Birinci ədədi daxil edin:"));
// let b = parseInt(prompt("Ikinci ədədi daxil edin:"));
// let c = parseInt(prompt("Üçüncü ədədi daxil edin:"));

// if (a >= b && a >= c) {
//   console.log("Ən böyük ədəd: " + a);
// } else if (b >= a && b >= c) {
//   console.log("Ən böyük ədəd: " + b);
// } else {
//   console.log("Ən böyük ədəd: " + c);
// }

//---------------------------------------------------------------------------------------------------------

// 4

// let age = parseInt(prompt("Yaşınızı daxil edin:"));
// if (age > 18) {
//   console.log("İcazə verilir");
// } else {
//   console.log("Qadağandır");
// }

//---------------------------------------------------------------------------------------------------------

// 5

// let imtahan = parseInt(prompt("İmtahan balını yaz:"));

// if (imtahan > 50) {
//   console.log("Keçdi");
// } else {
//   console.log("Qaldı");
// }

//---------------------------------------------------------------------------------------------------------

// 6

// let a = parseInt(prompt("Birinci ədədi daxil edin:"));
// let b = parseInt(prompt("Ikinci ədədi daxil edin:"));

// if (a > b) {
//   console.log("Ən böyük ədəd: " + a);
// } else {
//   console.log("Ən böyük ədəd: " + b);
// }

//---------------------------------------------------------------------------------------------------------

// 7

// let deg = parseInt(prompt("Temperaturu daxil et:"));

// if (deg < 0) {
//   console.log("Soyuq");
// } else if (0 < 25 && 25 > deg) {
//   console.log("Normal");
// } else {
//   console.log("Isti");
// }

//---------------------------------------------------------------------------------------------------------

// 8

// let password = "5656"; // düzgün şifrə
// let input = prompt("Şifrəni daxil edin:");

// if (input === password) {
//   console.log("Xoş gəldiniz");
// } else {
//   console.log("Yenidən cəhd edin");
// }

//---------------------------------------------------------------------------------------------------------

// 9

// let num = parseInt(prompt("Ədədi daxil edin:"));

// if (num % 2 === 0 && num % 3 === 0) {
//   console.log("Uyğundur");
// } else {
//   console.log("Uyğun deyil");
// }

//---------------------------------------------------------------------------------------------------------

// 10

// let year = parseInt(prompt("İli daxil edin:"));

// if (year % 400 === 0) {
//   console.log(year + " uzun ildir.");
// } else if (year % 4 === 0 && year % 100 !== 0) {
//   console.log(year + " uzun ildir.");
// } else {
//   console.log(year + " uzun il deyil.");
// }

//---------------------------------------------------------------------------------------------------------

//1. let day = parseInt(prompt("1-dən 7-yə qədər rəqəm daxil edin:"));

// switch (day) {
//   case 1:
//     console.log("Bazar ertəsi");
//     break;
//   case 2:
//     console.log("Çərşənbə axşamı");
//     break;
//   case 3:
//     console.log("Çərşənbə");
//     break;
//   case 4:
//     console.log("Cümə axşamı");
//     break;
//   case 5:
//     console.log("Cümə");
//     break;
//   case 6:
//     console.log("Şənbə");
//     break;
//   case 7:
//     console.log("Bazar");
//     break;
//   default:
//     console.log("Yanlış rəqəm daxil etdiniz!");
// }

//---------------------------------------------------------------------------------------------------------

//1. let number = parseInt(prompt("Ədəd daxil edin:"));

// if (number % 2 === 0 && number % 3 === 0 && number % 5 !== 0) {
//   console.log("Uyğundur");
// } else {
//   console.log("Uyğun deyil");
// }
