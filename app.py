from flask import Flask, render_template, request, redirect
from openpyxl import load_workbook
import os

app = Flask(__name__)

# Excel file path
excel_file = 'ticket.xlsx'

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/book', methods=['POST'])
def book_ticket():
    name = request.form['name']
    age = request.form['age']
    from_place = request.form['from_place']
    to_place = request.form['to_place']
    date = request.form['date']
    time = request.form['time']
    seats = request.form['seats']
    seat_type = request.form['seat_type']
    booking_type = request.form['booking_type']

    if not os.path.exists(excel_file):
        # Create a new Excel file if it doesn't exist
        from openpyxl import Workbook
        wb = Workbook()
        ws = wb.active
        ws.append(['Name', 'Age', 'From', 'To', 'Date', 'Time', 'Seats', 'Seat Type', 'Booking Type'])
        wb.save(excel_file)

    wb = load_workbook(excel_file)
    ws = wb.active
    ws.append([name, age, from_place, to_place, date, time, seats, seat_type, booking_type])
    wb.save(excel_file)

    return "Ticket booked successfully!"
    # Or redirect to home: return redirect('/')

if __name__ == '__main__':
    app.run(debug=True)
