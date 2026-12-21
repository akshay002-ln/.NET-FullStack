export interface AppointmentType {
  id: number,
  patientName: string,
  email: string,
  phone: string,
  age: number,
  gender: string,
  department: string,
  doctorName: string,
  appointmentDate: string,
  appointmentTime: string,
  reason: string,
  terms: boolean,
  status: string,
}

export interface DoctorType {
  id: number,
  name: string,
  department: string,
}
