import { test, expect ,  type APIRequestContext } from '@playwright/test';
import type {
    AuthResponse,
    BookingPayload,
    CreateBookingResponse,
} from '../../types/booking';

// Restful-booker API Documentation -> https://restful-booker.herokuapp.com/apidoc/

const validBooking: BookingPayload = {
    firstname: 'John',
    lastname: 'Doe',
    totalprice: 500,
    depositpaid: true,
    bookingdates:{
        checkin: '2026-12-15',
        checkout: '2026-12-25', 
    },
    additionalneeds: 'Pool pass',
};

async function getAuthToken(request: APIRequestContext): Promise<string> {
    const authRes = await request.post('/auth' , {
        data: { username: 'admin' , password: 'password123' },
    });
    expect(authRes.ok()).toBe(true);
    const { token }: AuthResponse = await authRes.json();
    expect(typeof token).toBe('string');
    expect(token.length).toBeGreaterThan(0);

    return token
}

test.describe('Restful-booker API' ,  () => {
    test ('create, read, update, delete a booking' ,  async ( { request }) => {

        const token = await getAuthToken(request);

        // create booking
        const createRes = await request.post('/booking' , { data: validBooking });
        expect(createRes.ok()).toBeTruthy();
        const created: CreateBookingResponse = await createRes.json();
        expect(created.booking).toMatchObject(validBooking);
        const { bookingid } = created;

        // read booking
        const getRes = await request.get(`/booking/${created.bookingid}`);
        expect(getRes.ok()).toBeTruthy();
        const fetched: BookingPayload = await getRes.json();
        expect(fetched).toMatchObject(validBooking);

        // update booking 
        const updatedBooking: BookingPayload = {
            ...validBooking,
            firstname: 'Jane',
            totalprice: 777,
        };
        const putRes = await request.put(`/booking/${bookingid}` , {
            headers: { Cookie: `token=${token}` },
            data: updatedBooking,
        });
        expect(putRes.ok()).toBeTruthy();
        const putBody: BookingPayload = await putRes.json();
        expect(putBody).toMatchObject(updatedBooking);

        // partial update of booking
        const patchRes = await request.patch(`/booking/${bookingid}` , {
            headers: { Cookie: `token=${token}`},
            data: { firstname: `Jim`, additionalneeds: 'Extra blankets'},
        });
        expect(patchRes.ok()).toBeTruthy();
        const patchBody: BookingPayload = await patchRes.json();
        expect(patchBody.firstname).toBe('Jim');
        expect(patchBody.additionalneeds).toBe('Extra blankets');

        // delete booking
        const deleteRes = await request.delete(`/booking/${bookingid}`, {
            headers: { Cookie: `token=${token}`},
        });
        expect(deleteRes.status()).toBe(201);
        
        const verifyDeletedRes = await request.get(`/booking/${bookingid}`);
        expect(verifyDeletedRes.status()).toBe(404);
    });

    test('filter bookings by firstname' , async ({ request }) => {
        const token = await getAuthToken(request);
        const uniqueFirstname = `RP${Date.now()}`;

        const createRes = await request.post('/booking', {
            data: {
                ...validBooking,
                firstname: uniqueFirstname,
            },
        });
        expect(createRes.ok()).toBe(true);
        const { bookingid }: CreateBookingResponse = await createRes.json();

        try{
            const filterRes = await request.get('/booking' , {
                params: { firstname: uniqueFirstname },
            });
            expect(filterRes.ok()).toBe(true);
            const matches: Array<{ bookingid: number }> = await filterRes.json();
            expect(matches.some((item) => item.bookingid === bookingid)).toBe(true);
        } finally {
            await request.delete(`/booking/${bookingid}` , {
                headers: { Cookie: `token=${token}`},
            });
        }
    });

    test('rejects unauthorized delete and returns 404 for unreal ID' , async ({ request }) => {
        const token = await getAuthToken(request);

        const createRes = await request.post('/booking' , {
            data: validBooking,
        });
        expect(createRes.ok()).toBe(true);
        const { bookingid }: CreateBookingResponse = await createRes.json();

        try {
            const unauthDeleteRes = await request.delete(`/booking/${bookingid}`);
            expect(unauthDeleteRes.status()).toBe(403);
            expect(unauthDeleteRes.ok()).toBe(false);

            const missingRes = await request.get('/booking/98876665657');
            expect(missingRes.status()).toBe(404);
            expect(missingRes.ok()).toBe(false);
        } finally {
            await request.delete(`/booking/${bookingid}` , {
                headers: { Cookie: `token=${token}`},
            });
        }
    });
});