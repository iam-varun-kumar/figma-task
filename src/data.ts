import gamepad from './assets/gamepad.svg'
import LCD from './assets/lcd-monitor.svg'
import keyboard from './assets/keyboard.svg'
import chair from './assets/chair.svg'
import northcoat from './assets/northcoat.svg'
import bag from './assets/baggucci.svg'
import cpuspeaker from './assets/cpuspeaker.svg'
import bookself from './assets/bookself.svg'
import phones from './assets/mobile.svg'
import computer from './assets/computer.svg'
import watch from './assets/SmartWatch.svg'
import camera from './assets/Category-Camera.svg'
import headphone from './assets/Category-Headphone.svg'
import gaming from './assets/Category-Gamepad.svg'

export interface Product {
    name: string;
    price: number;
    discount?: number;
    offerPrice?: number;
    reviews: number;
    isNew: boolean;
    availableColors?: number;
    image: string;
    ratings: number;
}

export interface Category {
    name: string;
    image: string
}

export const flashSales: Product[] = [
    {
        name: 'HAVIT HV-G92 Gamepad',
        price: 160,
        discount: 40,
        offerPrice: 120,
        reviews:88,
        ratings: 5,
        isNew: false,
        image: gamepad
    },
    {
        name: 'AK-900 Wired Keyboard',
        price: 1160,
        discount: 35,
        offerPrice: 960,
        reviews:75,
        ratings: 4,
        isNew: false,
        image: keyboard
    },
    {
        name: 'IPS LCD Gaming Monitor',
        price: 400,
        discount: 30,
        offerPrice: 370,
        reviews:99,
        ratings: 5,
        isNew: false,
        image:LCD
    },
    {
        name: 'S-Series Comfort Chair',
        price: 400,
        discount: 25,
        offerPrice: 375,
        reviews:99,
        ratings: 4.5,
        isNew: false,
        image:chair
    }
]

export const bestSellingProducts: Product[] = [
    {
        name: 'The north coat',
        price: 360,
        offerPrice: 260,
        reviews:65,
        ratings: 5,
        isNew: true,
        image: northcoat
    },
    {
        name: 'Gucci duffle bag',
        price: 1160,
        offerPrice: 960,
        reviews:65,
        ratings: 4.5,
        isNew: false,
        image: bag
    },
    {
        name: 'RGB liquid CPU Cooler',
        price: 170,
        offerPrice: 160,
        reviews:65,
        ratings: 4.5,
        isNew: false,
        image: cpuspeaker
    },
    {
        name: 'Small Book self',
        price: 460,
        offerPrice: 360,
        reviews:65,
        ratings: 5,
        isNew: true,
        image: bookself
    }
]

export const relatedItems: Product[] = [
    {
        name: 'HAVIT HV-G92 Gamepad',
        price: 160,
        discount: 40,
        offerPrice: 120,
        reviews:88,
        ratings: 5,
        isNew: false,
        image: gamepad
    },
    {
        name: 'AK-900 Wired Keyboard',
        price: 1160,
        discount: 35,
        offerPrice: 960,
        reviews:75,
        ratings: 4,
        isNew: false,
        image: keyboard
    },
    {
        name: 'IPS LCD Gaming Monitor',
        price: 400,
        discount: 30,
        offerPrice: 370,
        reviews:99,
        ratings: 5,
        isNew: false,
        image:LCD
    },
    {
        name: 'RGB liquid CPU Cooler',
        price: 170,
        offerPrice: 160,
        reviews:65,
        ratings: 4.5,
        isNew: false,
        image: cpuspeaker
    },
]

export const categories: Category[] = [
    {
        name: 'Phones',
        image: phones
    },
    {
        name: 'Computers',
        image: computer
    },
    {
        name: 'SmartWatch',
        image: watch
    },
    {
        name: 'Camera',
        image: camera
    },
    {
        name: 'HeadPhones',
        image: headphone
    },
    {
        name: 'Gaming',
        image: gaming
    }
]