// pages/info/SizeGuide.tsx
import React from "react";
import Container from "../../components/layout/Container";

const SizeGuide: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-800 text-white py-20">
        <Container>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Size Guide</h1>
          <p className="text-xl text-blue-100">Find your perfect fit</p>
        </Container>
      </div>

      <Container className="py-16">
        <div className="max-w-4xl mx-auto">
          {/* Clothing Size Chart */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">Men's Clothing</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Size</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Chest (in)</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Waist (in)</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Hip (in)</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr><td className="px-4 py-3">XS</td><td>32-34</td><td>26-28</td><td>32-34</td></tr>
                  <tr className="bg-gray-50"><td className="px-4 py-3">S</td><td>35-37</td><td>29-31</td><td>35-37</td></tr>
                  <tr><td className="px-4 py-3">M</td><td>38-40</td><td>32-34</td><td>38-40</td></tr>
                  <tr className="bg-gray-50"><td className="px-4 py-3">L</td><td>41-43</td><td>35-37</td><td>41-43</td></tr>
                  <tr><td className="px-4 py-3">XL</td><td>44-46</td><td>38-40</td><td>44-46</td></tr>
                  <tr className="bg-gray-50"><td className="px-4 py-3">XXL</td><td>47-49</td><td>41-43</td><td>47-49</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Women's Clothing */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">Women's Clothing</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Size</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Bust (in)</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Waist (in)</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Hip (in)</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr><td className="px-4 py-3">XS (0-2)</td><td>31-32</td><td>23-24</td><td>33-34</td></tr>
                  <tr className="bg-gray-50"><td className="px-4 py-3">S (4-6)</td><td>33-34</td><td>25-26</td><td>35-36</td></tr>
                  <tr><td className="px-4 py-3">M (8-10)</td><td>35-36</td><td>27-28</td><td>37-38</td></tr>
                  <tr className="bg-gray-50"><td className="px-4 py-3">L (12-14)</td><td>37-38</td><td>29-30</td><td>39-40</td></tr>
                  <tr><td className="px-4 py-3">XL (16-18)</td><td>39-41</td><td>31-33</td><td>41-43</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Shoe Size Chart */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">Shoe Size Conversion</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold">US Men</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">US Women</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">UK</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">EU</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">CM</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr><td>6</td><td>7.5</td><td>5.5</td><td>39</td><td>24.5</td></tr>
                  <tr className="bg-gray-50"><td>7</td><td>8.5</td><td>6.5</td><td>40</td><td>25</td></tr>
                  <tr><td>8</td><td>9.5</td><td>7.5</td><td>41</td><td>26</td></tr>
                  <tr className="bg-gray-50"><td>9</td><td>10.5</td><td>8.5</td><td>42</td><td>27</td></tr>
                  <tr><td>10</td><td>11.5</td><td>9.5</td><td>43</td><td>28</td></tr>
                  <tr className="bg-gray-50"><td>11</td><td>12.5</td><td>10.5</td><td>44</td><td>29</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Measuring Tips */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-4">How to Measure</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold mb-2">Chest</h3>
                <p className="text-sm text-gray-600">Measure around the fullest part of your chest, keeping the tape horizontal.</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Waist</h3>
                <p className="text-sm text-gray-600">Measure around your natural waistline, keeping the tape comfortably loose.</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Hips</h3>
                <p className="text-sm text-gray-600">Measure around the fullest part of your hips, about 8 inches below your waist.</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default SizeGuide;