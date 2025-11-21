/* eslint-disable no-unused-vars */
import React from "react";
import {
  AiOutlineShoppingCart,
  AiOutlineUser,
  AiOutlineCrown,
  AiOutlineHome,
  AiOutlineShop,
  AiOutlineWallet,
  AiOutlineMoneyCollect,
  AiOutlinePhone,
} from "react-icons/ai";

const actions = [
  {
    id: "orders",
    title: "Your Orders",
    desc: "Track, return, or buy things again",
    Icon: AiOutlineShoppingCart,
  },
  {
    id: "login",
    title: "Login & security",
    desc: "Edit login, name, and mobile number",
    Icon: AiOutlineUser,
  },
  {
    id: "addresses",
    title: "Your Addresses",
    desc: "Edit addresses for orders and gifts",
    Icon: AiOutlineHome,
  },
  {
    id: "payment",
    title: "Payment options",
    desc: "Edit or add payment methods",
    Icon: AiOutlineWallet,
  },
  {
    id: "contact",
    title: "Contact Us",
    desc: "Contact our customer service via phone or chat",
    Icon: AiOutlinePhone,
  },
];

export default function AccountPage() {
  return (
    <div className="min-h-screen bg-white py-12 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-semibold mb-8">Your Account</h1>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* eslint-disable-next-line no-unused-vars */}
          {actions.map(({ id, title, desc, Icon }) => (
            <button
              key={id}
              onClick={() => console.log(id)}
              className="group text-left flex items-center gap-4 p-6 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-300"
              aria-label={title}
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center text-2xl text-indigo-600 group-hover:bg-indigo-50 transition-colors">
                <Icon />
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-medium text-gray-900">{title}</h2>
                </div>
                <p className="mt-1 text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
