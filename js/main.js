// Tạo mảng rỗng
let my_Array = [];

// Dom tới phần hiện kết quả
let show_Ket_Qua = document.getElementById("show_Ket_Qua");

// KHI BẤM NÚT THÊM SỐ VÀO MẢNG
function btn_my_Array(event) {
  event.preventDefault();

  // Dom tới người dùng nhập
  let input_Number = document.getElementById("input_Array").value * 1;

  if (input_Number % 1 !== 0) {
    alert("Xin nhập số nguyên, không phải số thực");
    return;
  }

  my_Array.push(input_Number);
  document.getElementById("result_Array").innerHTML =
    "Array Number = [" + my_Array + "]";
}

// Lúc này mảng my_Array đã có số và index

// Kiểm tra số trong mảng là số dương
function check_So_Duong(so_Ban_Dau) {
  return so_Ban_Dau > 0;
}

// 1. BẤM NÚT TỔNG SỐ DƯƠNG
function btn_Tong_So_Duong(event) {
  event.preventDefault();

  if (my_Array.length === 0) {
    alert("Xin nhập số nguyên cho mảng");
  }

  let tong_So_Duong = 0;

  for (let i = 0; i < my_Array.length; i += 1) {
    if (check_So_Duong(my_Array[i])) {
      tong_So_Duong += my_Array[i];
    }
  }
  show_Ket_Qua.innerHTML = `
  <div class="text-emerald-700 font-bold text-center">
    Tổng các số dương của mảng là = ${tong_So_Duong}</div>
    `;
}

// 2. BẤM NÚT ĐẾM SỐ DƯƠNG
function btn_Dem_So_Duong(event) {
  event.preventDefault();

  if (my_Array.length === 0) {
    alert("Xin nhập số nguyên cho mảng");
  }

  let dem_So_Duong = 0;

  for (let i = 0; i < my_Array.length; i += 1) {
    if (check_So_Duong(my_Array[i])) {
      dem_So_Duong += 1;
    }
  }
  show_Ket_Qua.innerHTML = `
  <div class="text-emerald-700 font-bold text-center">
  Số lượng số dương trong mảng là = ${dem_So_Duong}</div>
    `;
}

// 3. BẤM NÚT TÌM SỐ NHỎ NHẤT TRONG MẢNG
function btn_So_Nho_Nhat(event) {
  event.preventDefault();

  if (my_Array.length === 0) {
    alert("Xin nhập số nguyên cho mảng");
  }

  let so_Min = my_Array[0];
  for (let i = 0; i < my_Array.length; i += 1) {
    if (so_Min > my_Array[i]) {
      so_Min = my_Array[i];
    }
  }
  show_Ket_Qua.innerHTML = `
  <div class="text-emerald-700 font-bold text-center">
  Số nhỏ nhất trong mảng là = ${so_Min}</div>
    `;
}

// 4. BẤM NÚT TÌM SỐ DƯƠNG NHỎ NHẤT TRONG MẢNG
function btn_So_Duong_Nho_Nhat(event) {
  event.preventDefault();

  if (my_Array.length === 0) {
    alert("Xin nhập số nguyên cho mảng");
  }

  let array_So_Duong = [];

  for (let i = 0; i < my_Array.length; i += 1) {
    if (check_So_Duong(my_Array[i])) {
      array_So_Duong.push(my_Array[i]);
    }
  }

  let so_Min = array_So_Duong[0];

  for (let j = 0; j < array_So_Duong.length; j += 1) {
    if (so_Min > array_So_Duong[j]) {
      so_Min = array_So_Duong[j];
    }
  }
  show_Ket_Qua.innerHTML = `
  <div class="text-emerald-700 font-bold text-center">
  Số dương nhỏ nhất trong mảng là = ${so_Min}</div>
    `;
}

// Kiểm tra số trong mảng là số dương
function check_So_Chan(so_Ban_Dau) {
  return so_Ban_Dau % 2 === 0;
}

// 5. BẤM NÚT TÌM SỐ CHẴN CUỐI CÙNG TRONG MẢNG
function btn_So_Chan_Cuoi_Cung(event) {
  event.preventDefault();

  if (my_Array.length === 0) {
    alert("Xin nhập số nguyên cho mảng");
  }

  let array_So_Chan = [];

  for (let i = 0; i < my_Array.length; i += 1) {
    if (check_So_Chan(my_Array[i])) {
      array_So_Chan.push(my_Array[i]);
    }
  }
  show_Ket_Qua.innerHTML = `
  <div class="text-emerald-700 font-bold text-center">
  Số chẵn cuối cùng trong mảng là = ${
    array_So_Chan[array_So_Chan.length - 1]
  }</div>
    `;
}

// 6. BẤM NÚT ĐỔI CHỖ
function btn_Doi_Cho(event) {
  event.preventDefault();

  if (my_Array.length === 0) {
    alert("Xin nhập số nguyên cho mảng");
  }

  let vi_Tri_1 = document.getElementById("vi_Tri_1").value * 1;
  let vi_Tri_2 = document.getElementById("vi_Tri_2").value * 1;

  let bien_Tam = my_Array[vi_Tri_1];
  my_Array[vi_Tri_1] = my_Array[vi_Tri_2];
  my_Array[vi_Tri_2] = bien_Tam;

  show_Ket_Qua.innerHTML = `
  <div class="text-emerald-700 font-bold text-center">
  Mảng mới sau khi đổi chỗ là = [${my_Array}]</div>
    `;
}

// 7. BẤM NÚT SẮP XẾP TĂNG DẦN
function btn_Sap_Xep_Tang(event) {
  event.preventDefault();

  if (my_Array.length === 0) {
    alert("Xin nhập số nguyên cho mảng");
  }

  for (let i = 0; i < my_Array.length - 1; i += 1) {
    for (let j = i + 1; j < my_Array.length; j += 1) {
      if (my_Array[i] > my_Array[j]) {
        let bien_Tam = my_Array[i];
        my_Array[i] = my_Array[j];
        my_Array[j] = bien_Tam;
      }
    }
  }

  let content = "";
  for (let z = 0; z < my_Array.length; z += 1) {
    console.log(my_Array[z]);
    if (my_Array[z] == my_Array[my_Array.length - 1]) {
      content += my_Array[z];
    } else {
      content += my_Array[z] + "; ";
    }
  }
  show_Ket_Qua.innerHTML = `
  <div class="text-emerald-700 font-bold text-center">
  Mảng mới sau khi sắp xếp là = [${content}]</div>
    `;
}

// Công thức tìm số nguyên tố
function so_Nguyen_To(number) {
  if (number <= 1) {
    return false;
  }

  for (let i = 2; i <= number - 1; i++) {
    if (number % i === 0) {
      return false;
    }
  }
  return true;
}

// 8. BẤM NÚT TÌM SỐ NGUYÊN TỐ ĐẦU TIÊN
function btn_So_Nguyen_To_first(event) {
  event.preventDefault();

  if (my_Array.length === 0) {
    alert("Xin nhập số nguyên cho mảng");
  }

  let array_So_Nguyen_To = [];

  for (let i = 0; i < my_Array.length; i += 1) {
    if (so_Nguyen_To(my_Array[i])) {
      array_So_Nguyen_To.push(my_Array[i]);
    }
  }
  if (array_So_Nguyen_To.length === 0) {
    array_So_Nguyen_To.push(-1);
  }

  show_Ket_Qua.innerHTML = `
  <div class="text-emerald-700 font-bold text-center">
  Số nguyên tố đầu tiên trong mảng là = ${array_So_Nguyen_To[0]} </div>`;
}

let my_New_Array = [];

// KHI BẤM NÚT THÊM SỐ VÀO MẢNG MỚI
function btn_my_New_Array(event) {
  event.preventDefault();

  // Dom tới người dùng nhập
  let input_Number = document.getElementById("input_New_Array").value;

  my_New_Array.push(input_Number);
  document.getElementById("result_New_Array").innerHTML =
    "New Array Number = [" + my_New_Array + "]";
}

// 9. BẤM NÚT ĐẾM SỐ NGUYÊN
function btn_Dem_So_Nguyen(event) {
  event.preventDefault();

  if (my_New_Array.length === 0) {
    alert("Xin nhập số nguyên cho mảng mới");
  }

  let count_So_Nguyen = 0;
  for (let i = 0; i < my_New_Array.length; i += 1) {
    if (my_New_Array[i] % 1 === 0) {
      count_So_Nguyen += 1;
    }
  }

  show_Ket_Qua.innerHTML = `
  <div class="text-emerald-700 font-bold text-center">
  Số nguyên trong mảng mới nhập là = ${count_So_Nguyen} </div>`;
}

// Kiểm tra số trong mảng là số âm
function check_So_Am(so_Ban_Dau) {
  return so_Ban_Dau < 0;
}

// 10. BẤM NÚT SO SÁNH SỐ DƯƠNG VÀ SỐ ÂM
function btn_So_Sanh_Duong_Am(event) {
  event.preventDefault();

  if (my_Array.length === 0) {
    alert("Xin nhập số nguyên cho mảng");
  }

  let count_So_Duong = 0;
  let count_So_Am = 0;

  for (let i = 0; i < my_Array.length; i += 1) {
    if (check_So_Duong(my_Array[i])) {
      count_So_Duong += 1;
    } else if (check_So_Am(my_Array[i])) {
      count_So_Am += 1;
    }
  }

  let content = "";

  if (count_So_Duong > count_So_Am) {
    content = "Số lượng số dương lớn hơn số âm";
  } else if (count_So_Duong < count_So_Am) {
    content = "Số lượng số âm lớn hơn số dương";
  } else {
    content = "Số lượng số dương bằng với số âm";
  }

  show_Ket_Qua.innerHTML = `
<div class="text-center">
  <span class="text-blue-900 font-bold">
  Tổng số dương trong mảng là = ${count_So_Duong};</span>
    <span class="text-red-700 font-bold">
  Tổng số âm trong mảng là = ${count_So_Am};</span>
      <span class="text-emerald-700 font-bold">
  ${content} </span>
  </div>
    `;
}
