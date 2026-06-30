import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Star, Trash2, Package, X, Edit } from 'lucide-react';
import axios from 'axios';
import apiConfig from '../apiConfig';
import UserNavbar from './UserNavbar';
import { toast } from 'react-toastify';
import './MyReviews.css';

const MyReviews = () => {
    const user = useSelector(state => state.user);
    const userId = user.userId;
    const [reviews, setReviews] = useState([]);

    const [selectedReview, setSelectedReview] = useState(null);
    const [showProductModal, setShowProductModal] = useState(false);

    useEffect(() => {
        const fetchReviews = async () => {
            if (!userId) return;
            try {
                const res = await axios.get(`${apiConfig.baseUrl}/reviews/user/${userId}`);
                setReviews(res.data.data || res.data);
            } catch (err) {
                console.error("Error fetching reviews:", err);
                setReviews([]);
            }
        };
        fetchReviews();
    }, [userId]);

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [reviewToDelete, setReviewToDelete] = useState(null);

    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [reviewToUpdate, setReviewToUpdate] = useState(null);
    const [updateRating, setUpdateRating] = useState(0);
    const [updateHoverRating, setUpdateHoverRating] = useState(0);
    const [updateComment, setUpdateComment] = useState('');

    const handleDeleteClick = (reviewId) => {
        setReviewToDelete(reviewId);
        setShowDeleteModal(true);
    };

    const confirmDelete = async () => {
        if (!reviewToDelete) return;
        try {
            await axios.delete(`${apiConfig.baseUrl}/reviews/${reviewToDelete}`);
            setReviews(reviews.filter(r => r._id !== reviewToDelete));
            toast.success("Review deleted successfully.");
            setShowDeleteModal(false);
            setReviewToDelete(null);
        } catch (err) {
            toast.error("Error deleting review.");
            setShowDeleteModal(false);
        }
    };

    const cancelDelete = () => {
        setShowDeleteModal(false);
        setReviewToDelete(null);
    };

    const handleUpdateClick = (review) => {
        setReviewToUpdate(review);
        setUpdateRating(review.rating);
        setUpdateComment(review.comment || review.reviewText || '');
        setShowUpdateModal(true);
    };

    const confirmUpdate = async () => {
        if (!updateRating) {
            toast.warning("Please select a rating.");
            return;
        }
        if (!updateComment.trim()) {
            toast.warning("Please write a review.");
            return;
        }

        const reviewId = reviewToUpdate._id || reviewToUpdate.id;
        if (!reviewId) return;

        try {
            await axios.put(`${apiConfig.baseUrl}/reviews/${reviewId}`, {
                rating: updateRating,
                comment: updateComment
            });
            setReviews(reviews.map(r => {
                const id = r._id || r.id;
                if (id === reviewId) {
                    return { ...r, rating: updateRating, comment: updateComment, reviewText: updateComment };
                }
                return r;
            }));
            toast.success("Review updated successfully.");
            setShowUpdateModal(false);
            setReviewToUpdate(null);
        } catch (err) {
            toast.error("Error updating review.");
        }
    };

    const cancelUpdate = () => {
        setShowUpdateModal(false);
        setReviewToUpdate(null);
        setUpdateHoverRating(0);
    };

    const openProductModal = (review) => {
        setSelectedReview(review);
        setShowProductModal(true);
    };

    const renderStars = (rating) => {
        return [...Array(5)].map((_, index) => (
            <Star key={index} size={14} fill={index < rating ? "#ffc107" : "none"} stroke={index < rating ? "#ffc107" : "#e0e0e0"} />
        ));
    };

    return (
        <div className="user-page">
            <UserNavbar />
            <div className="my-reviews-container">
                <h2>My Reviews</h2>
                {reviews.length === 0 ? (
                    <div className="no-reviews">You haven't written any reviews yet.</div>
                ) : (
                    <div className="reviews-grid">
                        {reviews.map(review => (
                            <div className="review-card" key={review._id}>
                                <div className="review-header">
                                    <div className="review-rating">{renderStars(review.rating)}</div>
                                    <div className="review-date">{new Date(review.date).toLocaleDateString()}</div>
                                </div>
                                <p className="review-text">"{review.comment || review.reviewText}"</p>
                                <div className="review-footer">
                                    <button className="btn-view-product" onClick={() => openProductModal(review)}>
                                        <Package size={16} /> View Product
                                    </button>
                                    <button className="btn-update" onClick={() => handleUpdateClick(review)}>
                                        <Edit size={16} /> Update
                                    </button>
                                    <button className="btn-delete" onClick={() => handleDeleteClick(review._id || review.id)}>
                                        <Trash2 size={16} /> Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {showProductModal && selectedReview && (
                <div className="modal-overlay">
                    <div className="modal-content product-modal">
                        <div className="modal-header">
                            <h3>Product Details</h3>
                            <button className="close-btn" onClick={() => setShowProductModal(false)}><X size={20} /></button>
                        </div>
                        <div className="modal-body">
                            <div className="product-modal-content">
                                <img src={selectedReview.animal?.coverImage || 'https://via.placeholder.com/150'} alt={selectedReview.animal?.animalName} className="modal-product-img" />
                                <div className="modal-product-details">
                                    <h4>{selectedReview.animal?.animalName || 'N/A'}</h4>
                                    <p className="category">{selectedReview.animal?.category}</p>
                                    <p className="price">₹{selectedReview.animal?.price}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {showDeleteModal && (
                <div className="logout-modal-overlay">
                    <div className="logout-modal-card">
                        <p>Are you sure you want to delete this review? This action cannot be undone.</p>
                        <div className="logout-modal-actions">
                            <button className="btn-confirm-logout" style={{ backgroundColor: '#d32f2f' }} onClick={confirmDelete}>Yes, Delete</button>
                            <button className="btn-cancel-logout" onClick={cancelDelete}>Cancel</button>
                        </div>
                    </div>
                </div>
            )}
            {showUpdateModal && reviewToUpdate && (
                <div className="modal-overlay">
                    <div className="modal-content product-modal" style={{padding: '20px'}}>
                        <div className="modal-header" style={{padding: '0 0 15px 0'}}>
                            <h3>Update Review</h3>
                            <button className="close-btn" onClick={cancelUpdate}><X size={20} /></button>
                        </div>
                        <div className="modal-body" style={{padding: '15px 0 0 0'}}>
                            <div className="rating-group" style={{marginBottom: '15px'}}>
                                <label style={{display: 'block', marginBottom: '8px', fontWeight: '500'}}>Your Rating</label>
                                <div className="star-rating" style={{display: 'flex', gap: '5px'}}>
                                    {[1, 2, 3, 4, 5].map(starVal => (
                                        <Star
                                            key={starVal}
                                            size={28}
                                            fill={(updateHoverRating || updateRating) >= starVal ? "#ffc107" : "none"}
                                            stroke={(updateHoverRating || updateRating) >= starVal ? "#ffc107" : "#ccc"}
                                            onMouseEnter={() => setUpdateHoverRating(starVal)}
                                            onMouseLeave={() => setUpdateHoverRating(0)}
                                            onClick={() => setUpdateRating(starVal)}
                                            style={{cursor: 'pointer'}}
                                        />
                                    ))}
                                </div>
                            </div>
                            <div className="form-group">
                                <label style={{display: 'block', marginBottom: '8px', fontWeight: '500'}}>Your Review</label>
                                <textarea
                                    style={{width: '100%', boxSizing: 'border-box', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', minHeight: '100px', resize: 'vertical', fontFamily: 'inherit'}}
                                    value={updateComment}
                                    onChange={(e) => setUpdateComment(e.target.value)}
                                ></textarea>
                            </div>
                            <div className="logout-modal-actions" style={{marginTop: '20px'}}>
                                <button className="btn-confirm-logout" style={{ backgroundColor: '#4caf50' }} onClick={confirmUpdate}>Update Review</button>
                                <button className="btn-cancel-logout" onClick={cancelUpdate}>Cancel</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyReviews;
