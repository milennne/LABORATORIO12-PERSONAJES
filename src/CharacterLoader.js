import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, Form, Button, Spinner, InputGroup } from 'react-bootstrap';
import './CharacterLoader.css';

function CharacterLoader() {
    const [characters, setCharacters] = useState([]);
    const [filteredCharacters, setFilteredCharacters] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    // Función para cargar todos los personajes de todas las páginas
    const loadAllCharacters = async () => {
        setLoading(true);
        try {
            let allCharacters = [];
            let nextUrl = 'https://swapi.dev/api/people/';
            
            // Cargar todas las páginas de personajes
            while (nextUrl) {
                const response = await axios.get(nextUrl);
                allCharacters = [...allCharacters, ...response.data.results];
                nextUrl = response.data.next;
            }
            
            // Ordenar alfabéticamente por nombre
            allCharacters.sort((a, b) => a.name.localeCompare(b.name));
            
            setCharacters(allCharacters);
            setFilteredCharacters(allCharacters);
            setLoading(false);
        } catch (error) {
            console.error('Error al cargar personajes:', error);
            setLoading(false);
        }
    };

    // Búsqueda en tiempo real
    useEffect(() => {
        if (searchTerm === '') {
            setFilteredCharacters(characters);
        } else {
            const filtered = characters.filter(character =>
                character.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
            // Ordenar resultados alfabéticamente
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            setFilteredCharacters(filtered);
        }
    }, [searchTerm, characters]);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    return (
        <Container className="character-loader-container">
            <div className="header-section">
                <h1 className="main-title">
                    <span className="star-wars-text">Star Wars</span>
                    <span className="subtitle">Directorio de Personajes</span>
                </h1>
            </div>

            <div className="controls-section">
                <Button 
                    variant="warning" 
                    size="lg"
                    onClick={loadAllCharacters} 
                    disabled={loading}
                    className="load-button w-100 mb-3"
                >
                    {loading ? (
                        <>
                            <Spinner
                                as="span"
                                animation="border"
                                size="sm"
                                role="status"
                                aria-hidden="true"
                                className="me-2"
                            />
                            Cargando Personajes...
                        </>
                    ) : (
                        <>
                            <i className="bi bi-download me-2"></i>
                            Cargar Todos los Personajes
                        </>
                    )}
                </Button>

                {characters.length > 0 && (
                    <InputGroup size="lg" className="search-input-group w-100">
                        <InputGroup.Text id="search-icon">
                            <i className="bi bi-search"></i>
                        </InputGroup.Text>
                        <Form.Control
                            type="text"
                            placeholder="Buscar personajes en tiempo real..."
                            value={searchTerm}
                            onChange={handleSearchChange}
                            className="search-input"
                            aria-label="Buscar personajes"
                            aria-describedby="search-icon"
                        />
                        {searchTerm && (
                            <Button 
                                variant="outline-secondary"
                                onClick={() => setSearchTerm('')}
                            >
                                <i className="bi bi-x-lg"></i>
                            </Button>
                        )}
                    </InputGroup>
                )}
            </div>

            {characters.length > 0 && (
                <div className="results-info">
                    <p className="text-muted">
                        Mostrando <strong>{filteredCharacters.length}</strong> de <strong>{characters.length}</strong> personajes
                        {searchTerm && ` para "${searchTerm}"`}
                    </p>
                </div>
            )}

            <Row className="characters-grid">
                {filteredCharacters.map((character, index) => (
                    <Col key={index} xs={12} sm={6} md={4} lg={3} className="mb-4">
                        <Card className="character-card h-100 shadow-sm">
                            <Card.Body>
                                <Card.Title className="character-name">
                                    {character.name}
                                </Card.Title>
                                <Card.Text className="character-details">
                                    <div className="detail-item">
                                        <i className="bi bi-gender-ambiguous me-2"></i>
                                        <strong>Género:</strong> {character.gender}
                                    </div>
                                    <div className="detail-item">
                                        <i className="bi bi-calendar-event me-2"></i>
                                        <strong>Nacimiento:</strong> {character.birth_year}
                                    </div>
                                    <div className="detail-item">
                                        <i className="bi bi-rulers me-2"></i>
                                        <strong>Altura:</strong> {character.height} cm
                                    </div>
                                    <div className="detail-item">
                                        <i className="bi bi-speedometer2 me-2"></i>
                                        <strong>Peso:</strong> {character.mass} kg
                                    </div>
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            {filteredCharacters.length === 0 && characters.length > 0 && (
                <div className="no-results">
                    <i className="bi bi-search" style={{ fontSize: '3rem', color: '#6c757d' }}></i>
                    <p className="mt-3">No se encontraron personajes que coincidan con "{searchTerm}"</p>
                </div>
            )}
        </Container>
    );
}

export default CharacterLoader;