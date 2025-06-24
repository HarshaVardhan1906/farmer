import React, { useEffect, useState } from 'react';
import '../styles.css';
import Sidebar from '../components/Sidebar';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useGetRequestCropsQuery } from '../redux/api/users';
import CropDetailModal from '../components/ExpandableCard';

const RequestCrops = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const { data: crops = [], error, isLoading, refetch } = useGetRequestCropsQuery();
  const [selectedCrop, setSelectedCrop] = useState(null);

  useEffect(() => {
    if (userInfo === undefined) return;
    if (!userInfo) {
      navigate('/', { replace: true });
    } else if (userInfo.userType !== 'buyer') {
      navigate('/farmerhome', { replace: true });
    } else {
      refetch();
    }
  }, [userInfo, navigate, refetch]);

  const handleCardClick = (crop) => {
    setSelectedCrop(crop);
  };

  const handleCloseModal = () => {
    setSelectedCrop(null);
  };

  return (
    <div>
        <div className="soil-container">
          <div className="soil-box">
            <h1>Requested Crops</h1>
          </div>
          {isLoading ? (
            <p>Loading crops...</p>
          ) : error ? (
            <p className="error">Error: {error.data?.message || error.message}</p>
          ) : crops.length > 0 ? (
            <div className="crops-grid">
              {crops.map((crop) => (
                <div
                  key={crop._id}
                  className="crop-card"
                  onClick={() => handleCardClick(crop)}
                >
                  <img
                    src={crop.cropImage || 'default-image-url.jpg'}
                    alt={crop.cropName}
                    className="crop-image"
                  />
                  <div className="crop-details">
                    <h2>{crop.cropName}</h2>
                    <p>Quantity: {crop.cropQuantity} kg</p>
                    <p>Location: {crop.location}</p>
                    <p>Price: {crop.cropPrice}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p>No crops found.</p>
          )}
        </div>
      {/* </div> */}
      {selectedCrop && (
        <CropDetailModal crop={selectedCrop} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default RequestCrops;