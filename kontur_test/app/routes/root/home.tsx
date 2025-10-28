import React from 'react';
import type { Route } from '../../+types/root';
import { Header } from '@/component/header/header';
import { Hero } from '@/component/hero/hero';
import { Advantages } from '@/component/advantages/advantages';
import { Features } from '@/component/features/features';
import { MapsPage } from '@/component/maps/maps';
import { Footer } from '@/component/footer/footer';

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "CoDe" },
        { name: "description", content: "Welcome to React Router!" },
    ];
}

const HomePage = () => {
    return (
        <div className='flex flex-col items-center'>
            <Header />
            <Hero />
            <Advantages />
            <Features />
            <MapsPage />
            <Footer />
        </div>
    )
}

export default HomePage