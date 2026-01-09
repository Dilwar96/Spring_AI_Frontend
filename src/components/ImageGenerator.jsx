import { useState } from "react"
import {
  Card,
  CardContent,
  TextField,
  Button,
  Box,
  Typography,
  Grid,
  CircularProgress,
  Alert,
} from "@mui/material"
import ImageIcon from "@mui/icons-material/Image"
import { buttonStyles, textFieldStyles, cardStyles, cardContentStyles, titleStyles } from "./styles"

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

function ImageGenerator() {
  const [prompt, setPrompt] = useState("")
  const [imageCount, setImageCount] = useState(1)
  const [imageUrls, setImageUrls] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const generateImage = async () => {
    if (!prompt.trim()) {
      setError("Bitte gib eine Bildbeschreibung ein")
      return
    }

    try {
      setLoading(true)
      setError("")
      setImageUrls([])
      const response = await fetch(`${API_BASE_URL}/generate-images?prompt=${encodeURIComponent(prompt)}&n=${imageCount}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })
      if (!response.ok) {
        throw new Error(`Fehler: ${response.status}`)
      }
      const urls = await response.json()
      setImageUrls(urls)
    } catch (error) {
      console.error("Error generating image:", error)
      setError("Fehler beim Generieren von Bildern: " + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      generateImage()
    }
  }

  return (
    <Card {...cardStyles}>
      <CardContent sx={cardContentStyles}>
        <Typography variant="h5" sx={titleStyles}>
           Bild-Generator
        </Typography>

        <Box sx={{ display: "flex", gap: { xs: 1, md: 2 }, mb: 3, alignItems: "flex-end", flexDirection: { xs: 'column', sm: 'row' } }}>
          <TextField
            fullWidth
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="z.B. Ein sonniger Strand mit Palmen..."
            variant="outlined"
            disabled={loading}
            sx={textFieldStyles}
          />
          <TextField
            type="number"
            value={imageCount}
            onChange={(e) => setImageCount(Math.max(1, Math.min(10, parseInt(e.target.value) || 1)))}
            label="Anzahl"
            variant="outlined"
            disabled={loading}
            inputProps={{ min: 1, max: 10 }}
            sx={{ 
              width: { xs: '100%', sm: '120px' }, 
              '& .MuiOutlinedInput-root': { borderRadius: '12px' } 
            }}
          />
          <Button
            variant="contained"
            startIcon={<ImageIcon />}
            onClick={generateImage}
            disabled={loading || !prompt.trim()}
            fullWidth={{ xs: true, sm: false }}
            sx={{
              ...buttonStyles,
              fontSize: buttonStyles.fontSize,
              padding: buttonStyles.padding,
              whiteSpace: "nowrap",
              "&:hover": buttonStyles.hover,
              "&:disabled": buttonStyles.disabled,
            }}
          >
            {loading ? "..." : "Generieren"}
          </Button>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress />
          </Box>
        )}

        {!loading && (
          <Grid container spacing={{ xs: 1, sm: 2 }}>
            {imageUrls.map((url, index) => (
              <Grid item xs={12} sm={6} md={6} lg={3} key={index}>
                <Box
                  component="img"
                  src={url}
                  alt={`Generated ${index + 1}`}
                  sx={{
                    width: "100%",
                    height: { xs: "200px", sm: "250px" },
                    objectFit: "cover",
                    borderRadius: 2,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    transition: "transform 0.3s ease",
                    cursor: "pointer",
                    "&:hover": {
                      transform: "scale(1.02)",
                    },
                  }}
                />
              </Grid>
            ))}
          </Grid>
        )}
      </CardContent>
    </Card>
  )
}

export default ImageGenerator
