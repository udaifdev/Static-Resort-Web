import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import Dining from './pages/Dining';
import Activities from './pages/Activities';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import GenericPage from './pages/GenericPage';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/:resortSlug" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="rooms" element={<Rooms />} />
                <Route path="dining" element={<Dining />} />
                <Route path="activities" element={<Activities />} />
                <Route path="trekking" element={<GenericPage title="Trekking" />} />
                <Route path="swimming-pool" element={<GenericPage title="Swimming Pool" />} />
                <Route path="camp-fire" element={<GenericPage title="Camp Fire" />} />
                <Route path="games" element={<GenericPage title="Games" />} />
                <Route path="gallery" element={<Gallery />} />
                <Route path="location" element={<GenericPage title="Location" />} />
                <Route path="contact" element={<Contact />} />
            </Route>
        </Routes>
    );
}

export default App;
