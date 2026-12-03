import mongoose, { Schema } from 'mongoose'

const base = { versionKey: false } as const
const idPath = { type: String, required: true }

export const UserModel = mongoose.model(
  'User',
  new Schema(
    {
      _id: idPath,
      name: { type: String, required: true },
      email: { type: String, required: true, unique: true, lowercase: true },
      passwordHash: { type: String, required: true },
      role: { type: String, enum: ['customer', 'restaurant', 'admin', 'courier'], required: true },
      phone: String,
      restaurantId: String,
      status: { type: String, default: 'نشط' },
      createdAt: { type: String, default: () => new Date().toISOString() },
    },
    base,
  ),
  'users',
)

export const RestaurantModel = mongoose.model(
  'Restaurant',
  new Schema(
    {
      _id: idPath,
      name: String,
      cuisine: String,
      categories: [String],
      rating: Number,
      reviews: Number,
      deliveryTime: Number,
      deliveryFee: Number,
      minOrder: Number,
      branches: Number,
      image: String,
      badge: String,
      description: String,
      status: { type: String, enum: ['active', 'suspended'], default: 'active' },
      owner: String,
      ownerEmail: String,
    },
    base,
  ),
  'restaurants',
)

export const MenuItemModel = mongoose.model(
  'MenuItem',
  new Schema(
    {
      _id: idPath,
      restaurantId: { type: String, required: true, index: true },
      name: String,
      description: String,
      price: Number,
      category: String,
      image: String,
      emoji: String,
      available: { type: Boolean, default: true },
    },
    base,
  ),
  'menuitems',
)

export const OrderModel = mongoose.model(
  'Order',
  new Schema(
    {
      _id: idPath,
      restaurantId: { type: String, index: true },
      restaurantName: String,
      customerId: String,
      customerEmail: { type: String, index: true },
      customerName: String,
      phone: String,
      address: String,
      note: String,
      items: [{ _id: false, name: String, qty: Number, price: Number }],
      total: Number,
      status: {
        type: String,
        enum: ['new', 'preparing', 'readyForPickup', 'onway', 'delivered', 'rejected'],
        default: 'new',
      },
      deliveryFee: Number,
      deliveryCode: String,
      courierId: { type: String, index: true },
      courierName: String,
      courierPhone: String,
      courierProgress: Number,
      courierLocation: { _id: false, lat: Number, lng: Number, updatedAt: String },
      rating: { _id: false, stars: Number, comment: String, at: String },
      readyAt: String,
      acceptedAt: String,
      pickedUpAt: String,
      deliveredAt: String,
      createdAt: String,
    },
    base,
  ),
  'orders',
)

export const JoinRequestModel = mongoose.model(
  'JoinRequest',
  new Schema(
    {
      _id: idPath,
      name: String,
      owner: String,
      type: String,
      date: String,
      emoji: String,
      phone: String,
      status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    },
    base,
  ),
  'joinrequests',
)
