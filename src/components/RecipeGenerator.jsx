import { useState } from "react"
import {
  Card,
  CardContent,
  TextField,
  Button,
  Box,
  Typography,
  Alert,
  Paper,
  CircularProgress,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material"
import RestaurantIcon from "@mui/icons-material/Restaurant"
import { buttonStyles, textFieldStyles, cardStyles, cardContentStyles, titleStyles, responseHeaderStyles, responseTextStyles, outputPaperStyles } from "./styles"

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

function RecipeGenerator() {
  const [ingredients, setIngredients] = useState("")
  const [cuisine, setCuisine] = useState("any")
  const [dietaryRestrictions, setDietaryRestrictions] = useState("none")
  const [recipe, setRecipe] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const createRecipe = async () => {
    if (!ingredients.trim()) {
      setError("Bitte gib mindestens ein Zutatt ein")
      return
    }

    try {
      setLoading(true)
      setError("")
      const response = await fetch(
        `${API_BASE_URL}/recipe-creator?ingredients=${encodeURIComponent(ingredients)}&cuisine=${encodeURIComponent(cuisine)}&dietaryRestrictions=${encodeURIComponent(dietaryRestrictions)}`,
        { method: "GET" }
      )
      if (!response.ok) {
        throw new Error(`Server error: ${response.status} ${response.statusText}`)
      }
      const data = await response.text()
      setRecipe(data)
    } catch (error) {
      console.error("Error generating recipe:", error)
      setError("Fehler beim Generieren des Rezepts")
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      createRecipe()
    }
  }

  return (
    <Card {...cardStyles}>
      <CardContent sx={cardContentStyles}>
        <Typography variant="h5" sx={titleStyles}>
           Rezept-Generator
        </Typography>

        <Box sx={{ mb: 2 }}>
          <TextField
            fullWidth
            multiline
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="z.B. Huhn, Tomaten, Zwiebeln"
            variant="outlined"
            rows={{ xs: 4, sm: 5, md: 4 }}
            disabled={loading}
            sx={textFieldStyles}
          />
        </Box>

        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" sx={{ fontWeight: 600, color: '#475569', mb: 1.5, fontSize: { xs: '0.85rem', md: '0.95rem' } }}>
            Rezept-Einstellungen
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <FormControl fullWidth>
              <InputLabel>Küche</InputLabel>
              <Select
                value={cuisine}
                onChange={(e) => setCuisine(e.target.value)}
                label="Küche"
                disabled={loading}
                sx={{
                  borderRadius: '12px',
                  fontSize: { xs: '0.9rem', md: '1rem' },
                }}
              >
                <MenuItem value="any">Beliebig</MenuItem>
                <MenuItem value="Italian">Italienisch</MenuItem>
                <MenuItem value="Asian">Asiatisch</MenuItem>
                <MenuItem value="Mexican">Mexikanisch</MenuItem>
                <MenuItem value="Indian">Indisch</MenuItem>
                <MenuItem value="French">Französisch</MenuItem>
                <MenuItem value="Mediterranean">Mediterranisch</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Diätetische Einschränkungen</InputLabel>
              <Select
                value={dietaryRestrictions}
                onChange={(e) => setDietaryRestrictions(e.target.value)}
                label="Diätetische Einschränkungen"
                disabled={loading}
                sx={{
                  borderRadius: '12px',
                  fontSize: { xs: '0.9rem', md: '1rem' },
                }}
              >
                <MenuItem value="none">Keine</MenuItem>
                <MenuItem value="vegetarian">Vegetarisch</MenuItem>
                <MenuItem value="vegan">Vegan</MenuItem>
                <MenuItem value="gluten-free">Glutenfrei</MenuItem>
                <MenuItem value="dairy-free">Laktosefrei</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>

        <Button
          variant="contained"
          endIcon={<RestaurantIcon />}
          onClick={createRecipe}
          disabled={loading || !ingredients.trim()}
          fullWidth={true}
          sx={{
            mb: 1.5,
            ...buttonStyles,
            fontSize: buttonStyles.fontSize,
            padding: buttonStyles.padding,
            "&:hover": buttonStyles.hover,
            "&:disabled": buttonStyles.disabled,
          }}
        >
          {loading ? "Wird generiert..." : "Rezept erstellen"}
        </Button>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 3 }}>
            <CircularProgress />
          </Box>
        )}

        {recipe && (
          <Paper sx={{ ...outputPaperStyles, maxHeight: { xs: "300px", md: "500px" }, overflow: "auto" }}>
            <Typography variant="subtitle2" sx={responseHeaderStyles}>
               Dein Rezept:
            </Typography>
            <Typography
              variant="body2"
              sx={{
                ...responseTextStyles,
                fontFamily: "monospace",
                fontSize: { xs: "0.8rem", md: "0.95rem" },
              }}
            >
              {recipe}
            </Typography>
          </Paper>
        )}
      </CardContent>
    </Card>
  )
}

export default RecipeGenerator
