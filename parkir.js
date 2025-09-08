// Fungsi untuk menghitung biaya parkir motor
function calculateMotorcycle(hours) {
  // Biaya jam pertama adalah 2000 Rupiah
  const firstHourFee = 2000;
  // Biaya jam selanjutnya adalah 1000 Rupiah
  const subsequentHourFee = 1000;

  // Jika waktu parkir kurang dari atau sama dengan 1 jam
  if (hours <= 1) {
    return firstHourFee;
  } else {
    // Biaya total = biaya jam pertama + (jumlah jam tambahan * biaya jam selanjutnya)
    return firstHourFee + (hours - 1) * subsequentHourFee;
  }
}

// Fungsi untuk menghitung biaya parkir mobil
function calculateCar(hours) {
  // Biaya jam pertama adalah 5000 Rupiah
  const firstHourFee = 5000;
  // Biaya jam selanjutnya adalah 2000 Rupiah
  const subsequentHourFee = 2000;

  // Jika waktu parkir kurang dari atau sama dengan 1 jam
  if (hours <= 1) {
    return firstHourFee;
  } else {
    // Biaya total = biaya jam pertama + (jumlah jam tambahan * biaya jam selanjutnya)
    return firstHourFee + (hours - 1) * subsequentHourFee;
  }
}

// Data durasi parkir (dalam jam)
const motorcycleHours = [1, 2, 3];
const carHours = [1, 2];

// Hitung total pendapatan dari motor
const totalMotorRevenue = motorcycleHours.reduce((total, hours) => {
  return total + calculateMotorcycle(hours);
}, 0);

// Hitung total pendapatan dari mobil
const totalCarRevenue = carHours.reduce((total, hours) => {
  return total + calculateCar(hours);
}, 0);

// Hitung total pendapatan keseluruhan
const totalRevenue = totalMotorRevenue + totalCarRevenue;

console.log(`Total pendapatan dari parkir motor: ${totalMotorRevenue} Rupiah`);
console.log(`Total pendapatan dari parkir mobil: ${totalCarRevenue} Rupiah`);
console.log(`Total pendapatan keseluruhan: ${totalRevenue} Rupiah`);