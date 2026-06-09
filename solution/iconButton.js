/*
  Adım 1: Aşağıdaki HTML button yapısını oluşturup geri dönecek `IconButton` isimli bir fonksiyon yazın.

  <button class="btn btn-{btnColor}">
    <i class="{iconClass}" />
    {btnText}
  </button>

  'IconButton' fonksiyonu 3 argüman alacak: 
  - btnText: butonun içindeki metin
  - btnColor: butonun arkplan rengi [ blue | orange | red ] değerlerini alabilir
  - iconClass: FontAwesome kütüphanesi icon class ismi 

Adım 2: Bu fonksiyonu kullanarak aşağıdaki butonları oluşturun: 

    1 - { btnText: "Aç", btnColor: "blue", iconClass: "fa fa-folder-open" }
    2 - { btnText: "Düzenle", btnColor: "orange", iconClass: "fa fa-pen" }
    3 - { btnText: "Sil", btnColor: "red", iconClass: "fa fa-trash" }

Adım 3: Oluşturduğunuz buttonları div#icon-buttons içerisine ekleyin

*/

/**
 * It creates and returns IconButton component
 * @param {String} btnText Button's content text
 * @param {String} color blue | orange
 * @param {String} iconClass Font Awesome Icon Library class names
 * @returns IconButton component
 */
const iconButton = (btnText, color, iconClass) => {
  const btn = document.createElement('button');
  btn.textContent = btnText;
  btn.className = 'btn btn-' + color;

  const icon = document.createElement('i'); // <i></i>
  icon.className = iconClass; // <i class="fa-solid fa-house"></i>

  btn.prepend(icon);

  return btn;
};

const btn1 = iconButton('Aç', 'blue', 'fa fa-folder-open');
const btn2 = iconButton('Düzenle', 'orange', 'fa fa-pen');
const btn3 = iconButton('Sil', 'red', 'fa fa-trash');

const container = document.getElementById('icon-buttons');
container.append(btn1);
container.append(btn2);
container.append(btn3);
