import {test, expect} from '@playwright/test';

test.only('Event Booking', async({page})=>{
await page.goto("https://eventhub.rahulshettyacademy.com/login");
await page.getByRole('textbox',{name:'Email'}).fill('blkkgh@olipii.com');
await page.getByPlaceholder('••••••').fill('Abcd@1234');
await page.getByRole('button',{name:'Sign In'}).click();
// Validating the home page title.
await expect(page.getByRole("heading",{name:'Discover & Book Amazing Events'})).toBeVisible();

// Clicking the Manage Events for Create Events
await page.locator('a').filter({hasText:"Manage Events"}).first().click();
await expect(page.getByText('+ New Event')).toBeVisible();
await page.getByPlaceholder('Event title').fill('Mastering Playwright – End-to-End Automation Testing');
await page.getByPlaceholder('Describe the event…').fill('Join us for an engaging learning session on Playwright, a modern automation testing framework designed for reliable end-to-end testing of web applications.');
await page.getByLabel('Category').selectOption('Workshop');
await page.getByPlaceholder('e.g. Bangalore').fill('Coimbatore');
await page.getByPlaceholder('Venue name & address').fill('Tidel Park');
await page.getByRole('textbox',{name:'Event Date & Time'}).press('ArrowRight');
await page.getByRole('textbox',{name:'Event Date & Time'}).fill('2027-02-12T10:00');
await page.getByPlaceholder('0.00').fill('5');
await page.getByRole('spinbutton',{name:'Total Seats'}).fill('150');
await page.getByRole('button',{name:'+ Add Event'}).click();
// Validating the event has created based on the success message.
await expect(page.getByText('Event created!')).toBeVisible();

// Navigating to Event page and checking the created event displays and can able to register the event.

await page.getByTestId('nav-events').click();
await expect(page.getByText('Upcoming Events')).toBeVisible();

const Before_allevents=page.getByTestId('event-card') //Locate the Cards
await Before_allevents.allTextContents(); // Checks all the Cards details
await expect(page.getByTestId('event-card').first()).toBeVisible(); //Asserts that first card is displaying
const Before_Created_Event=Before_allevents.filter({hasText:'Mastering Playwright – End-to-End Automation Testing'}) //Accessing the Created Event
await expect(Before_Created_Event).toBeVisible();

const Before_seat_count= await Before_Created_Event.locator('span.text-xs').nth(1).textContent();
const seatsBeforeBooking=parseInt(Before_seat_count,10)

// Clicking the Book Now button and booking the seat
await Before_Created_Event.getByTestId('book-now-btn').click();

await expect(page.locator('#ticket-count')).toBeVisible();
await page.getByLabel('Full Name').fill('Vishnu');
await page.locator('#customer-email').fill('blkkgh@olipii.com');
await page.getByPlaceholder('+91 98765 43210').fill('9876543210');
await page.locator('.confirm-booking-btn').click();

const Tktref=page.locator(".booking-ref").first();
await expect(Tktref).toBeVisible();
const bookingRef= await Tktref.textContent();

await page.getByRole('button',{name:'View My Bookings'}).click();

await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/bookings');
const Booked_Events= page.getByTestId('booking-card')
await Booked_Events.allTextContents();
await expect(Booked_Events.first()).toBeVisible();
const Book_Ref_Match= Booked_Events.locator('.booking-ref').filter(bookingRef);

await expect(Book_Ref_Match.first()).toBeVisible();

await expect(Booked_Events.first().filter({hasText:Before_Created_Event})).toBeTruthy();

await page.getByTestId('nav-events').click();


const After_allevents=page.getByTestId('event-card') //Locate the Cards
await After_allevents.allTextContents(); // Checks all the Cards details
await expect(page.getByTestId('event-card').first()).toBeVisible(); //Asserts that first card is displaying
const AFter_Created_Event=After_allevents.filter({hasText:'Mastering Playwright – End-to-End Automation Testing'}) //Accessing the Created Event
await expect(AFter_Created_Event).toBeVisible();

const After_seat_count= await AFter_Created_Event.locator('span.text-xs').nth(1).textContent();
const seatsAfterBooking=parseInt(After_seat_count,10);

await expect(seatsBeforeBooking === seatsAfterBooking).toBeFalsy();
});



test ('Eligible for Event Refund', async({page})=>{

const Email='blkkgh@olipii.com';
const Password='Abcd@1234'

await page.goto("https://eventhub.rahulshettyacademy.com/");
await page.getByRole('textbox',{name:'Email'}).fill(Email);
await page.getByPlaceholder('••••••').fill(Password);
await page.getByRole('button',{name:'Sign In'}).click();

await page.getByTestId('nav-events').click();
await expect(page.getByText('Upcoming Events')).toBeVisible();

const Before_allevents=page.getByTestId('event-card') 
const Before_Created_Event=Before_allevents.first();
await Before_Created_Event.getByTestId('book-now-btn').click();

await expect(page.locator('#ticket-count')).toBeVisible();
await page.getByLabel('Full Name').fill('Vishnu');
await page.locator('#customer-email').fill(Email);
await page.getByPlaceholder('+91 98765 43210').fill('9876543210');
await page.locator('.confirm-booking-btn').click();

await page.getByRole('button',{name:'View My Bookings'}).click();
await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/bookings');
const Booked_Events= page.getByTestId('booking-card');
await Booked_Events.first().getByRole('button',{name:'View Details'}).click();
await expect(page.getByRole('heading',{name:'Booking Information'})).toBeVisible();

const bookingRef = page.locator('span').nth(4);
const Book_ref=bookingRef.textContent();
await bookingRef.isVisible();

const event_title = page.locator('h1:has-text("Dilli Diwali Mela")');
await event_title.isVisible();
const Event_title=event_title.textContent();

await expect(Book_ref[0] === Event_title[0]).toBeTruthy();

await page.getByTestId("check-refund-btn").click();
await expect(page.locator('#refund-spinner')).toBeVisible();
await expect(page.locator('#refund-spinner')).toBeHidden({timeout: 6000});

const Eligible_Toast=page.getByText('Eligible for refund. Single-ticket bookings qualify for a full refund.');

await expect(Eligible_Toast).toBeVisible();
await expect(Eligible_Toast.filter({hasText:'Eligible for refund'})).toBeVisible();
await expect(Eligible_Toast.filter({hasText:'Single-ticket bookings qualify for a full refund.'})).toBeVisible();

})

test ('Not Eligible for Event Refund', async({page})=>{
const Email='blkkgh@olipii.com';
const Password='Abcd@1234'

await page.goto("https://eventhub.rahulshettyacademy.com/");
await page.getByRole('textbox',{name:'Email'}).fill(Email);
await page.getByPlaceholder('••••••').fill(Password);
await page.getByRole('button',{name:'Sign In'}).click();

await page.getByTestId('nav-events').click();
await expect(page.getByText('Upcoming Events')).toBeVisible();

const Before_allevents=page.getByTestId('event-card') 
const Before_Created_Event=Before_allevents.first();
await Before_Created_Event.getByTestId('book-now-btn').click();

const Plus_btn= page.getByRole('button',{name:'+'});
for(let i=0;i<2;i++){
    await Plus_btn.click();
}
const tkt_count=await page.locator('#ticket-count').textContent();
await page.getByLabel('Full Name').fill('Vishnu');
await page.locator('#customer-email').fill(Email);
await page.getByPlaceholder('+91 98765 43210').fill('9876543210');
await page.locator('.confirm-booking-btn').click();

await page.getByRole('button',{name:'View My Bookings'}).click();
await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/bookings');
const Booked_Events= page.getByTestId('booking-card');
await Booked_Events.first().getByRole('button',{name:'View Details'}).click();
await expect(page.getByRole('heading',{name:'Booking Information'})).toBeVisible();

const bookingRef = page.locator('span').nth(4);
const Book_ref=bookingRef.textContent();
await bookingRef.isVisible();

const event_title = page.locator('h1:has-text("Dilli Diwali Mela")');
await event_title.isVisible();
const Event_title=event_title.textContent();

await expect(Book_ref[0] === Event_title[0]).toBeTruthy();

await page.getByTestId("check-refund-btn").click();
await expect(page.locator('#refund-spinner')).toBeVisible();
await expect(page.locator('#refund-spinner')).toBeHidden({timeout: 6000});

const Eligible_Toast=page.getByText(new RegExp(`Not eligible for refund. Group bookings \\(${tkt_count} tickets\\) are non-refundable.`));
await expect(Eligible_Toast).toBeVisible();
await expect(Eligible_Toast.filter({hasText:'Not eligible for refund.'})).toBeVisible();
await expect(Eligible_Toast.filter({hasText:'Group bookings (3 tickets) are non-refundable.'})).toBeVisible();
})