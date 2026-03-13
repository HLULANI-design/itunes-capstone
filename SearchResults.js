import React from 'react';
import { Container, Row, Col, Card, Button, Alert } from 'react-bootstrap';

const SearchResults = ({ results, onAddToFavorites, onRemoveFromFavorites, isFavorite }) => {
  if (results.length === 0) {
    return null;
  }

  return (
    <Container className="my-5">
      <Row>
        <Col>
          <h3 className="mb-4">
            <i className="bi bi-search-heart me-3" style={{color: '#667eea'}}></i>
            Search Results ({results.length} items found)
          </h3>
        </Col>
      </Row>
      
      <Row>
        {results.map((item) => (
          <Col key={item.trackId} lg={3} md={4} sm={6} className="mb-4">
            <Card className="media-item h-100">
              <Card.Img 
                variant="top" 
                src={item.artworkUrl100 ? item.artworkUrl100.replace('100x100', '300x300') : `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300" style="background:#f8f9fa"><rect width="300" height="300" fill="#e9ecef"/><text x="150" y="150" text-anchor="middle" dy=".3em" font-family="Arial, sans-serif" font-size="24" fill="#6c757d">♪</text></svg>`)}`}
                alt={item.trackName || item.collectionName}
                className="album-cover"
                onError={(e) => {
                  e.target.src = `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300" style="background:#f8f9fa"><rect width="300" height="300" fill="#e9ecef"/><text x="150" y="150" text-anchor="middle" dy=".3em" font-family="Arial, sans-serif" font-size="24" fill="#6c757d">♪</text></svg>`)}`;
                  e.target.onerror = null; // Prevent infinite loop
                }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="text-truncate" title={item.trackName || item.collectionName}>
                  {item.trackName || item.collectionName}
                </Card.Title>
                <Card.Subtitle className="mb-2 text-muted text-truncate" title={item.artistName}>
                  {item.artistName}
                </Card.Subtitle>
                
                {item.releaseDate && (
                  <Card.Text className="small text-muted">
                    Released: {new Date(item.releaseDate).getFullYear()}
                  </Card.Text>
                )}
                
                {item.primaryGenreName && (
                  <Card.Text className="small">
                    <span className="badge bg-secondary">{item.primaryGenreName}</span>
                  </Card.Text>
                )}
                
                {item.trackPrice && (
                  <Card.Text className="small fw-bold">
                    R {item.trackPrice}
                  </Card.Text>
                )}
                
                <div className="mt-auto">
                  {isFavorite(item.trackId) ? (
                    <Button 
                      className="btn-favorite active w-100" 
                      size="sm"
                      onClick={() => onRemoveFromFavorites(item.trackId)}
                    >
                      <i className="bi bi-heart-fill me-2"></i>
                      Remove from Favourites
                    </Button>
                  ) : (
                    <Button 
                      className="btn-favorite w-100" 
                      size="sm"
                      onClick={() => onAddToFavorites(item)}
                    >
                      <i className="bi bi-heart me-2"></i>
                      Add to Favourites
                    </Button>
                  )}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default SearchResults;