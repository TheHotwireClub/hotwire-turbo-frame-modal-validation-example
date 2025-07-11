class Product < ApplicationRecord
  validates :permalink, presence: true
end
