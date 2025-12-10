"use strict";

/*
   New Perspectives on HTML5 and CSS3, 8th Edition
   Tutorial 10
   Tutorial Case

   Author: Andrew C
   Date:  Dec 6

   Filename:   lht_calendar.js  

   Function List:
   createCalendar(calDate)
      Creates the calendar table for the month specified in the
      calDate parameter. The current date is highlighted in 
      the table.

   calCaption(calDate)
      Writes the caption of the calendar table

   calWeekdayRow()
      Writes the weekday title rows in the calendar table

   daysInMonth(calDate)
      Returns the number of days in the month from calDate

   calDays(calDate)
      Writes the daily rows in the calendar table, highlighting calDate
	
*/

// Date to display the calendar month for (September 2021 as sample)
var thisDay = new Date("September 24, 2021");

// Render the calendar for 'thisDay' when DOM is ready
document.getElementById("calendar").innerHTML = createCalendar(thisDay);

function createCalendar(calDate) {
   var calendarHTML = "<table id='calendar_table'>";
   calendarHTML += calCaption(calDate);
   calendarHTML += calWeekdayRow(); 
   calendarHTML += calDays(calDate);
   calendarHTML += "</table>";
   return calendarHTML;
}

function calCaption(calDate) {
   var monthName = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
   ];
   var thisMonth = calDate.getMonth();
   var thisYear = calDate.getFullYear();
   return "<caption>" + monthName[thisMonth] + " " + thisYear + "</caption>";
}

function calWeekdayRow() {
   var dayName = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
   var rowHTML = "<tr>";
   for (var i = 0; i < dayName.length; i++) {
      rowHTML += "<th class='calendar_weekdays'>" + dayName[i] + "</th>";
   }
   rowHTML += "</tr>";
   return rowHTML;
}
function daysInMonth(calDate) {
   var dayCount = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
   var thisMonth = calDate.getMonth();
   var thisYear = calDate.getFullYear();
   if (thisMonth == 1) {
      if ((thisYear % 4 == 0 && thisYear % 100 != 0) || (thisYear % 400 == 0)) {
         return 29;
      }
   }
   return dayCount[thisMonth];
}

function calDays(calDate) {
   var day = new Date(calDate.getFullYear(), calDate.getMonth(), 1);
   var weekDay = day.getDay();
   var monthDays = daysInMonth(calDate);
   var highlightDay = calDate.getDate();
   var today = new Date();                    // real today
   var dayHTML = "<tr>";
   for (var i = 0; i < weekDay; i++) {
      dayHTML += "<td></td>";
   }
   for (var i = 1; i <= monthDays; i++) {
      day.setDate(i);
      weekDay = day.getDay();
      if (weekDay == 0 && i != 1) {
         dayHTML += "</tr><tr>";
      }
      // Determine if this cell should be marked as selected or today's date
      var cellId = "";
      if (calDate.getFullYear() == today.getFullYear() && calDate.getMonth() == today.getMonth() && i == today.getDate()) {
         cellId = " id='calendar_today'";
      } else if (i == highlightDay) {
         cellId = " id='calendar_highlight'";
      }

      // Get event HTML for this day (if any)
      var eventHTML = (typeof dayEvent !== 'undefined' && dayEvent[i]) ? dayEvent[i] : "";

      dayHTML += "<td class='calendar_dates'" + cellId + ">" + i + eventHTML + "</td>";
   }
   // Fill in trailing empty cells to finish the last week row
   if (weekDay != 6) {
      for (var j = weekDay + 1; j <= 6; j++) {
         dayHTML += "<td></td>";
      }
   }
   dayHTML += "</tr>";
   return dayHTML;
}
// Note: `createCalendar` already calls `calDays`, so there's no need to call it again.

