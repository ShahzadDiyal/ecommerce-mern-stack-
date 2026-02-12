import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a product name'],
    trim: true,
    maxlength: [100, 'Name cannot be more than 100 characters']
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true
  },
  price: {
    type: Number,
    required: [true, 'Please add a price'],
    min: [0, 'Price must be positive']
  },
  originalPrice: {
    type: Number,
    min: [0, 'Price must be positive']
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  image: {
    type: String,
    default: 'https://via.placeholder.com/400'
  },
  images: [{
    type: String
  }],
  stock: {
    type: Number,
    required: true,
    min: [0, 'Stock cannot be negative'],
    default: 0
  },
  sold: {
    type: Number,
    default: 0
  },
  rating: {
    type: Number,
    min: [0, 'Rating must be at least 0'],
    max: [5, 'Rating cannot be more than 5'],
    default: 0
  },
  numReviews: {
    type: Number,
    default: 0
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isNew: {
    type: Boolean,
    default: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  tags: [{
    type: String
  }]
}, {
  timestamps: true
});

// Create slug from name
productSchema.pre('save', function() {
  this.slug = this.name.toLowerCase().split(' ').join('-');
  // next();
});

// Update product count in category when product is saved
productSchema.post('save', async function() {
  const Category = mongoose.model('Category');
  const count = await mongoose.model('Product').countDocuments({ category: this.category });
  await Category.findByIdAndUpdate(this.category, { productCount: count });
});

// Update product count in category when product is removed
productSchema.post('remove', async function() {
  const Category = mongoose.model('Category');
  const count = await mongoose.model('Product').countDocuments({ category: this.category });
  await Category.findByIdAndUpdate(this.category, { productCount: count });
});

export default mongoose.model('Product', productSchema);