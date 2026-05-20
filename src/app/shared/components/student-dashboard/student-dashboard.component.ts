import { Component, OnInit } from '@angular/core';
import { Istd } from '../../models/std';
import { SnackBarService } from '../../services/snackbar.service';


@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {
  stdArr: Array<Istd> = [
    {
      fname: 'Jhon',
      lname: 'Doe',
      email: 'jhon@gmail.com',
      contact: 1234567890,
      stdId: '121',
      isActive: true
    },
    {
      fname: 'May',
      lname: 'Doe',
      email: 'may@gmail.com',
      contact: 1234567890,
      stdId: '122',
      isActive: false
    },
    {
      fname: 'April',
      lname: 'Doe',
      email: 'april@gmail.com',
      contact: 1234567890,
      stdId: '123',
      isActive: true
    },
    {
      fname: 'Feb',
      lname: 'Doe',
      email: 'feb@gmail.com',
      contact: 1234567890,
      stdId: '124',
      isActive: false
    }
  ]

  getEditStd !: Istd

  constructor(
    private _SnackBarService: SnackBarService
  ) { }
  ngOnInit(): void {
  }

  getNewStd(newStd: Istd) {
    this.stdArr.push(newStd)
    this._SnackBarService.openSnackBar(`The New Student ${newStd.fname} added Successfully !!!`)
  }

  getRemoveId(id: string) {
    let getIndex = this.stdArr.findIndex(s => s.stdId === id)
    this.stdArr.splice(getIndex, 1)
    this._SnackBarService.openSnackBar(`The Student with Id ${id} removed Successfully !!!`)
  }

  getEditObj(editOBj: Istd) {
    this.getEditStd = editOBj
  }

  getUpdateStd(UpdateObj: Istd) {
    let getIndex = this.stdArr.findIndex(s => s.stdId === UpdateObj.stdId)
    this.stdArr[getIndex] = UpdateObj
    this._SnackBarService.openSnackBar(`The Student with Id ${UpdateObj.stdId} updated Successfully !!!`)

  }



}