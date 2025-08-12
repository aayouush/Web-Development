import React, { memo } from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Typography,
  Button,
  Box,
  Chip
} from '@mui/material';
import { LocationOn, Schedule } from '@mui/icons-material';
import { Link } from 'react-router-dom';

const RaceCard = memo(({ race, formatDate }) => {
  return (
    <Card
      className="race-card-hover"
      sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}
    >
      <CardMedia
        component="img"
        height="200"
        image={race.image || '/api/placeholder/400/200'}
        alt={race.name}
        loading="lazy"
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flex: 1 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
          {race.name}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <LocationOn sx={{ mr: 1, color: 'text.secondary' }} />
          <Typography variant="body2" color="text.secondary">
            {race.location}, {race.country}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Schedule sx={{ mr: 1, color: 'text.secondary' }} />
          <Typography variant="body2" color="text.secondary">
            {race.date && formatDate(race.date)}
          </Typography>
        </Box>
        <Chip
          label={`From $${race.basePrice}`}
          color="primary"
          sx={{ fontWeight: 'bold' }}
        />
      </CardContent>
      <CardActions>
        <Button
          fullWidth
          variant="contained"
          component={Link}
          to={`/race/${race.id}`}
        >
          View Details
        </Button>
      </CardActions>
    </Card>
  );
});

RaceCard.displayName = 'RaceCard';

export default RaceCard;
