import React from 'react';
import '../styles/BadgeSelector.css';

interface Badge {
  id: string;
  label: string;
  color?: string;
}

interface BadgeSelectorProps {
  selectedBadges: Badge[];
  nonRelevantBadges: Badge[];
  availableBadges: Badge[];
  onAddBadge: (badge: Badge) => void;
  onMarkBadgeNonRelevant: (badge: Badge) => void;
  onMoveToSelected: (badge: Badge) => void;
  onRemoveBadge: (badge: Badge) => void;
  onRemoveNonRelevantBadge: (badge: Badge) => void;
}

const BadgeSelector: React.FC<BadgeSelectorProps> = ({
  selectedBadges,
  nonRelevantBadges,
  availableBadges,
  onAddBadge,
  onMarkBadgeNonRelevant,
  onMoveToSelected,
  onRemoveBadge,
  onRemoveNonRelevantBadge
}) => {
  return (
    <div className="badge-selector">
      <div className="badge-top-sections">
        {/* Selected Badges Section */}
        <div className="badges-section selected-section">
          <h4>Valgte perspektiver 🎯</h4>
          <div className="badges-list">
            {selectedBadges.length === 0 ? (
              <p className="empty-text">Ingen perspektiver valgt ennå</p>
            ) : (
              selectedBadges.map(badge => (
                <div
                  key={badge.id}
                  className="badge selected-badge"
                  style={{
                    backgroundColor: badge.color || '#3498db',
                    borderColor: badge.color || '#3498db'
                  }}
                >
                  <span className="badge-label">{badge.label}</span>
                  <div className="badge-actions">
                    <button
                      className="move-btn"
                      onClick={() => onMarkBadgeNonRelevant(badge)}
                      title="Marker som ikke relevant"
                    >
                      Ikke relevant
                    </button>
                    <button
                      className="remove-btn"
                      onClick={() => onRemoveBadge(badge)}
                      title="Flytt til tilgjengelige"
                    >
                      Tilgjengelig
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Non-Relevant Badges Section */}
        <div className="badges-section non-relevant-section">
          <h4>Ikke relevante perspektiver</h4>
          <div className="badges-list">
            {nonRelevantBadges.length === 0 ? (
              <p className="empty-text">Ingen perspektiver er markert som ikke relevante</p>
            ) : (
              nonRelevantBadges.map(badge => (
                <div
                  key={badge.id}
                  className="badge non-relevant-badge"
                  style={{
                    borderColor: badge.color || '#95a5a6'
                  }}
                >
                  <span className="badge-label">{badge.label}</span>
                  <div className="badge-actions">
                    <button
                      className="move-btn"
                      onClick={() => onMoveToSelected(badge)}
                      title="Flytt til valgte"
                    >
                      Velg
                    </button>
                    <button
                      className="remove-btn"
                      onClick={() => onRemoveNonRelevantBadge(badge)}
                      title="Flytt til tilgjengelige"
                    >
                      Tilgjengelig
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Available Badges Section */}
      <div className="badges-section available-section">
        <h4>Tilgjengelige perspektiver</h4>
        <div className="badges-list">
          {availableBadges.length === 0 ? (
            <p className="empty-text">Ingen tilgjengelige perspektiver</p>
          ) : (
            availableBadges.map(badge => (
              <div
                key={badge.id}
                className="badge available-badge"
                style={{
                  backgroundColor: 'transparent',
                  borderColor: badge.color || '#95a5a6'
                }}
              >
                <span className="badge-label">{badge.label}</span>
                <div className="badge-actions">
                  <button
                    className="add-btn"
                    onClick={() => onAddBadge(badge)}
                    title="Legg til i valgte"
                    style={{ color: badge.color || '#95a5a6' }}
                  >
                    Velg
                  </button>
                  <button
                    className="mark-irrelevant-btn"
                    onClick={() => onMarkBadgeNonRelevant(badge)}
                    title="Marker som ikke relevant"
                  >
                    Ikke relevant
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default BadgeSelector;
