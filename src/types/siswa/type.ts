export interface DATA_SISWA {
  id: string;
  nama_lengkap: string;
  nisn: string;
  tanggal_lahir: string;
  tempat_lahir: string;
  jenis_kelamin: string;
  kelas: {
    id: string;
    nama_kelas: string;
    guru: {
      id: string;
      nama_guru: string;
      no_telp: string;
    };
  };
  nama_wali: string;
  no_telp_wali: string;
  alamat: string;
}

export interface DATA_SISWA_FORM {
  nama_lengkap: string;
  nisn: string;
  tanggal_lahir: Date;
  tempat_lahir: string;
  jenis_kelamin: string;
  kelasId: string;
  nama_wali: string;
  no_telp_wali: string;
  alamat: string;
}
