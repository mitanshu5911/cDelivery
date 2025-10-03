import React, { useState, useEffect, useMemo } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";

export default function PostRequest() {
  const { studentProfile, user } = useAuth();
  const navigate = useNavigate();

  const [items, setItems] = useState([
    { name: "", quantity: 1, unit: "piece", estimatedPrice: "" },
  ]);
  const [deliveryLocation, setDeliveryLocation] = useState("");
  const [totalDeliveryFee, setTotalDeliveryFee] = useState(0);
  const [urgency, setUrgency] = useState("Low");
  const [instructions, setInstructions] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!studentProfile) {
      navigate("/profile");
      return;
    }
    if (studentProfile?.role !== "hosteller") {
      alert("You are not a hosteller. (If you are, please update your profile)");
      navigate("/");
      return;
    }
  }, [studentProfile, navigate]);

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    // keep numbers as numbers
    if (field === "quantity") newItems[index][field] = Number(value) || "";
    else if (field === "estimatedPrice") newItems[index][field] = value;
    else newItems[index][field] = value;
    setItems(newItems);
  };

  const addItem = () => {
    setItems([...items, { name: "", quantity: 1, unit: "piece", estimatedPrice: "" }]);
  };

  const removeItem = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  };

  const estimatedItemsTotal = useMemo(() => {
    return items.reduce((sum, it) => {
      const price = parseFloat(it.estimatedPrice);
      const qty = Number(it.quantity) || 0;
      return sum + (Number.isFinite(price) ? price  : 0);
    }, 0);
  }, [items]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const requestData = {
        userId: user._id,
        items,
        deliveryLocation,
        totalDeliveryFee: Number(totalDeliveryFee) || 0,
        urgency,
        instructions,
      };

      await axios.post("http://localhost:5000/api/requests", requestData);
      alert("Request posted successfully!");
      navigate("/getyourpostrequest");
    } catch (error) {
      console.error("Error posting request:", error);
      alert("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  
  const container = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { staggerChildren: 0.05, duration: 0.4 } },
  };
  const item = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-orange-300 via-orange-200 to-orange-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.995 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        className="max-w-5xl mx-auto"
      >
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-orange-900">Post a Request</h1>
            <p className="mt-1 text-sm text-orange-800/70">Quickly create a shopping/delivery request for campus helpers.</p>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <div className="px-3 py-1 rounded-full bg-orange-600 text-white text-sm font-medium shadow">{items.length} items</div>
            <div className="px-3 py-1 rounded-full bg-white/80 text-orange-900 text-sm font-medium shadow-sm">Urgency: {urgency}</div>
          </div>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {/* Left - Form */}
          <motion.div variants={item} className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-md ring-1 ring-orange-50">
            <section className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-orange-800">Items</h3>
                <p className="text-sm text-orange-700/60">Add what you need and provide estimated prices to help helpers decide.</p>
              </div>

              <div className="space-y-3">
                {items.map((itemObj, index) => (
                  <motion.div
                    key={index}
                    variants={item}
                    className="grid grid-cols-12 gap-3 items-center bg-orange-50/60 p-3 rounded-xl "
                  >
                    <input
                      className="col-span-12 sm:col-span-5 p-2 rounded-md border border-transparent focus:border-orange-300 focus:ring-2 focus:ring-orange-200"
                      type="text"
                      placeholder="Item name (e.g. Amul Milk)"
                      value={itemObj.name}
                      onChange={(e) => handleItemChange(index, "name", e.target.value)}
                      required
                    />

                    <input
                      className="col-span-4 sm:col-span-2 p-2 rounded-md border border-transparent focus:border-orange-300 focus:ring-2 focus:ring-orange-200"
                      type="number"
                      min="1"
                      placeholder="Qty"
                      value={itemObj.quantity}
                      onChange={(e) => handleItemChange(index, "quantity", e.target.value)}
                      required
                    />

                    <select
                      className="col-span-4 sm:col-span-2 p-2 rounded-md border border-transparent focus:border-orange-300 focus:ring-2 focus:ring-orange-200"
                      value={itemObj.unit}
                      onChange={(e) => handleItemChange(index, "unit", e.target.value)}
                    >
                      <option value="piece">Piece</option>
                      <option value="kg">Kg</option>
                      <option value="g">Gram</option>
                      <option value="liter">Liter</option>
                      <option value="ml">ml</option>
                      <option value="pack">Pack</option>
                    </select>

                    <input
                      className="col-span-12 sm:col-span-2 p-2 rounded-md border border-transparent focus:border-orange-300 focus:ring-2 focus:ring-orange-200"
                      type="number"
                      step="0.01"
                      placeholder="Est. Price"
                      value={itemObj.estimatedPrice}
                      onChange={(e) => handleItemChange(index, "estimatedPrice", e.target.value)}
                    />

                    <div className="col-span-12 sm:col-span-1 flex justify-end">
                      {items.length > 1 ? (
                        <button
                          type="button"
                          onClick={() => removeItem(index)}
                          className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white shadow hover:scale-105 transition-transform ring-1 ring-orange-100"
                          aria-label="Remove item"
                        >
                          ✕
                        </button>
                      ) : (
                        <div className="w-9 h-9" />
                      )}
                    </div>
                  </motion.div>
                ))}

                <div>
                  <button
                    type="button"
                    onClick={addItem}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-600 text-white font-medium shadow hover:brightness-90 active:scale-95 transition"
                  >
                    + Add Item
                  </button>
                </div>
              </div>

              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-orange-800 mb-1">Delivery Location</label>
                  <input
                    type="text"
                    value={deliveryLocation}
                    onChange={(e) => setDeliveryLocation(e.target.value)}
                    className="w-full p-3 rounded-md border border-transparent focus:border-orange-300 focus:ring-2 focus:ring-orange-200"
                    placeholder="e.g. Hostel A, Room 102"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-orange-800 mb-1">Total Delivery Fee (₹)</label>
                  <input
                    type="number"
                    value={totalDeliveryFee}
                    onChange={(e) => setTotalDeliveryFee(e.target.value)}
                    className="w-full p-3 rounded-md border border-transparent focus:border-orange-300 focus:ring-2 focus:ring-orange-200"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-orange-800 mb-1 ">Urgency</label>
                  <select
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value)}
                    className="w-full p-3 rounded-md border border-orange-800 focus:border-orange-300 focus:ring-2 focus:ring-orange-200"
                  >
                    <option value="Low">🟢 Low</option>
                    <option value="Medium">🟡 Medium</option>
                    <option value="High">🔴 High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-orange-800 mb-1">Additional Instructions</label>
                  <textarea
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    rows="3"
                    placeholder="E.g. Fresh vegetables only, avoid packed milk"
                    className="w-full p-3 rounded-md border border-transparent focus:border-orange-300 focus:ring-2 focus:ring-orange-200"
                  ></textarea>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-r from-orange-600 to-orange-500 text-white font-semibold shadow-lg hover:scale-[1.01] active:scale-95 transition-transform"
                >
                  {loading ? "Posting..." : "🚀 Post Request"}
                </button>
              </div>
            </section>
          </motion.div>

        
          <motion.aside variants={item} className="lg:col-span-1 sticky top-6 self-start">
            <div className="bg-white rounded-2xl p-5 shadow-md ring-1 ring-orange-50">
              <h4 className="text-lg font-semibold text-orange-800">Request Summary</h4>
              <p className="text-sm text-orange-700/70">Preview of items and estimated costs.</p>

              <div className="mt-4 space-y-3">
                <div className="flex justify-between text-sm text-orange-700/80">
                  <span>Items</span>
                  <span className="font-medium">{items.length}</span>
                </div>

                <div className="flex justify-between text-sm text-orange-700/80">
                  <span>Items total</span>
                  <span className="font-medium">₹ {estimatedItemsTotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-sm text-orange-700/80">
                  <span>Delivery fee</span>
                  <span className="font-medium">₹ {Number(totalDeliveryFee || 0).toFixed(2)}</span>
                </div>

                <div className="border-t pt-3 mt-3 flex justify-between items-center">
                  <div>
                    <div className="text-xs text-orange-600/90">Estimated total</div>
                    <div className="text-xl font-bold text-orange-900">₹ {(estimatedItemsTotal + Number(totalDeliveryFee || 0)).toFixed(2)}</div>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                      className="px-3 py-2 rounded-lg bg-orange-100 text-orange-800 font-medium shadow hover:translate-y-[-2px] transition-transform"
                    >
                      Quick edit
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-4 text-xs text-orange-600/70">
                <strong>Tip:</strong> Add estimated prices to help helpers bid or accept faster.
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 }}
              className="mt-4"
            >
              <div className="bg-orange-50 rounded-2xl p-4 text-sm text-orange-800/80 ring-1 ring-orange-50">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">Policy</div>
                    <div className="text-xs">Be respectful and provide clear instructions.</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.aside>
        </motion.form>
      </motion.div>
    </div>
  );
}
