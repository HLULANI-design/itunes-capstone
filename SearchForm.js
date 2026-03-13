import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';

/**
 * SearchForm Component
 * 
 * Provides the main search interface for iTunes content
 * Features a modern design with:
 * - Search input with inline icon
 * - Media type selector dropdown
 * - Responsive layout
 * - Loading states and validation
 */
const SearchForm = ({ onSearch, loading }) => {
  // Local state for form inputs
  const [searchTerm, setSearchTerm] = useState('');
  const [mediaType, setMediaType] = useState('all');

  // Vinyl records background styling for hero section
  const vinylBackgroundStyle = {
    background: `linear-gradient(rgba(45, 55, 72, 0.85), rgba(74, 85, 104, 0.85)), url('/images/vinyl-records.png')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };

  // Available media types for iTunes search
  const mediaOptions = [
    { value: 'all', label: 'All' },
    { value: 'movie', label: 'Movies' },
    { value: 'podcast', label: 'Podcasts' },
    { value: 'music', label: 'Music' },
    { value: 'audiobook', label: 'Audiobooks' },
    { value: 'shortFilm', label: 'Short Films' },
    { value: 'tvShow', label: 'TV Shows' },
    { value: 'software', label: 'Software' },
    { value: 'ebook', label: 'eBooks' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim(), mediaType);
    }
  };

  return (
    <div className="search-container" style={vinylBackgroundStyle}>
      <Container>
        <Row className="justify-content-center">
          <Col lg={8}>
            <Card className="search-form border-0">
              <Card.Body>
                <h2 className="mb-4 text-dark">
                  <i className="bi bi-music-note-list me-3" style={{color: '#667eea'}}></i>
                  Search iTunes Store & Apple Books
                </h2>
                <Form onSubmit={handleSubmit}>
                  <Row className="g-4">
                    <Col md={7} className="mb-3">
                      <Form.Group>
                        <Form.Label className="fw-semibold text-dark mb-3">
                          <i className="bi bi-search me-2" style={{color: '#667eea'}}></i>
                          Search Term
                        </Form.Label>
                        <div className="position-relative">
                          <Form.Control
                            type="text"
                            placeholder="Search for music, movies, podcasts, books..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            size="lg"
                            required
                            className="shadow-sm border-0 ps-5"
                            style={{
                              borderRadius: '12px',
                              backgroundColor: '#f8fafc',
                              fontSize: '1.1rem',
                              padding: '0.875rem 1rem 0.875rem 3.5rem'
                            }}
                          />
                          <i className="bi bi-search position-absolute" 
                             style={{
                               left: '1.2rem',
                               top: '50%',
                               transform: 'translateY(-50%)',
                               color: '#94a3b8',
                               fontSize: '1.2rem'
                             }}>
                          </i>
                        </div>
                      </Form.Group>
                    </Col>
                    <Col md={3} className="mb-3">
                      <Form.Group>
                        <Form.Label className="fw-semibold text-dark mb-3">
                          <i className="bi bi-collection me-2" style={{color: '#667eea'}}></i>
                          Media Type
                        </Form.Label>
                        <Form.Select 
                          value={mediaType} 
                          onChange={(e) => setMediaType(e.target.value)}
                          size="lg"
                          className="shadow-sm border-0"
                          style={{
                            borderRadius: '12px',
                            backgroundColor: '#f8fafc',
                            fontSize: '1.1rem'
                          }}
                        >
                          {mediaOptions.map(option => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={2} className="mb-3">
                      <Form.Label className="fw-semibold text-dark mb-3 d-block">
                        &nbsp;
                      </Form.Label>
                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-100 shadow-sm"
                        disabled={loading}
                        style={{
                          background: loading ? '#94a3b8' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          border: 'none',
                          borderRadius: '12px',
                          fontSize: '1.1rem',
                          fontWeight: '600',
                          letterSpacing: '0.5px',
                          padding: '0.875rem 1rem',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        {loading ? (
                          <>
                            <div className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></div>
                            <span className="d-none d-lg-inline">Searching</span>
                          </>
                        ) : (
                          <>
                            <i className="bi bi-search me-2"></i>
                            <span className="d-none d-lg-inline">Search</span>
                          </>
                        )}
                      </Button>
                    </Col>
                  </Row>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default SearchForm;