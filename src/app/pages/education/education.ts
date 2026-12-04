import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatExpansionModule } from '@angular/material/expansion';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule, MatExpansionModule],
  templateUrl: './education.html',
  styleUrl: './education.css',
})
export class Education {

  educationList = [
    {
      degree: 'Bachelor of Technology (B.Tech)',
      stream: 'Electronics and Communication Engineering (ECE)',
      institution: 'Narula Institute of Technology (MAKAUT)',
      location: 'Kolkata, West Bengal',
      duration: 'August 2022 - June 2026',
      score: '7.55 CGPA',
      status: 'Completed',
      icon: '🎓',
      description:
        'Studied electronics, communication systems, programming, embedded systems and software engineering.',
      subjects: ['Data Structures & Algorithms', 'Object Oriented Programming', 'Java', 'Digital Electronics',
        'Microprocessors', 'Database Management', 'Computer Networks', 'Signal and System']
    },
    {
      degree: 'West Bengal Council of Higher Secondary Education',
      stream: 'SCIENCE',
      institution: 'GOMAKPOTA GUNADHAR VIDYAMANDIR(HIGH SCHOOL)',
      location: 'West Bengal, India',
      duration: '2020 - 2022',
      score: '87 Percent',
      status: 'Completed',
      icon: '📚',
      description: 'Completed Higher Secondary Education in the Science stream, studying Physics, Chemistry, Mathematics, and developing analytical thinking, problem-solving, and a strong foundation in scientific concepts.',
      subjects: ['BENGALI', 'ENGLISH', 'PHYSICS', 'CHEMISTRY', 'MATHEMATICS', 'BIOLOGICAL SCIENCE']
    },
    {
      degree: 'West Bengal Board of Secondary Education',
      stream: 'GENERAL EDUCATION',
      institution: 'GOMAKPOTA GUNADHAR VIDYAMANDIR(HIGH SCHOOL)',
      location: 'Gomakpota, Narayanchak, Paschim Medinipur, West Bengal, India - 721154',
      duration: '2019 - 2020',
      score: '66.85 Percentage',
      status: 'Completed',
      icon: '🏫',
      description: 'Built a foundation in Mathematics, Science and General education.',
      subjects: ['BENGALI', 'ENGLISH', 'MATHEMATICS', 'PHYSICAL SCIENCE', 'LIFE SCIENCE', 'HISTORY', 'GEOGRAPHY']
    }
  ];

  // B.Tech Semester Results
  semesterResults = [
    { semester: '1st Semester', sgpa: '7.50', result: 'Pass' },
    { semester: '2nd Semester', sgpa: '7.20', result: 'Pass' },
    { semester: '3rd Semester', sgpa: '7.65', result: 'Pass' },
    { semester: '4th Semester', sgpa: '7.40', result: 'Pass' },
    { semester: '5th Semester', sgpa: '7.80', result: 'Pass' },
    { semester: '6th Semester', sgpa: '7.60', result: 'Pass' },
    { semester: '7th Semester', sgpa: '7.50', result: 'Pass' },
    { semester: '8th Semester', sgpa: '7.55', result: 'Pass' }
  ];

  // Higher Secondary (12th) Results
  higherSecondaryResults = [
    { subject: 'BENGALI', fullMarks: 100, obtained: 66, grade: 'B+' },
    { subject: 'ENGLISH', fullMarks: 100, obtained: 76, grade: 'A' },
    { subject: 'PHYSICS', fullMarks: 100, obtained: 90, grade: 'O' },
    { subject: 'CHEMISTRY', fullMarks: 100, obtained: 86, grade: 'A+' },
    { subject: 'MATHEMATICS', fullMarks: 100, obtained: 88, grade: 'A+' },
    { subject: 'BIOLOGICAL SCIENCE', fullMarks: 100, obtained: 95, grade: 'O' }
  ];

  // Secondary (10th) Results
  secondaryResults = [
    { subject: 'BENGALI', fullMarks: 100, obtained: 67, grade: 'A' },
    { subject: 'ENGLISH', fullMarks: 100, obtained: 73, grade: 'A' },
    { subject: 'MATHEMATICS', fullMarks: 100, obtained: 61, grade: 'A' },
    { subject: 'PHYSICAL SCIENCE', fullMarks: 100, obtained: 62, grade: 'A' },
    { subject: 'LIFE SCIENCE', fullMarks: 100, obtained: 69, grade: 'A' },
    { subject: 'HISTORY', fullMarks: 100, obtained: 65, grade: 'A' },
    { subject: 'GEOGRAPHY', fullMarks: 100, obtained: 71, grade: 'A' }
  ];

}
