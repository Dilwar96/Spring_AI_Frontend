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
} from "@mui/material"
import SendIcon from "@mui/icons-material/Send"
import { buttonStyles, textFieldStyles, cardStyles, cardContentStyles, titleStyles, responseHeaderStyles, responseTextStyles, outputPaperStyles } from "./styles"

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

function ChatComponent() {
  const [prompt, setPrompt] = useState("")
  const [chatResponses, setChatResponses] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const askAI = async () => {
    if (!prompt.trim()) {
      setError("Bitte gib eine Frage ein")
      return
    }

    try {
      setLoading(true)
      setError("")
      const encodedPrompt = encodeURIComponent(prompt)
      const response = await fetch(`${API_BASE_URL}/ask-ai?prompt=${encodedPrompt}`, {
        method: "GET",
      })

      if (!response.ok) {
        throw new Error(`Server error: ${response.status} ${response.statusText}`)
      }

      const data = await response.text()
      setChatResponses(data)
    } catch (error) {
      console.error("Error fetching data:", error)
      setError(error.message || "Fehler beim Abrufen der Antwort vom KI-System")
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      askAI()
    }
  }

  return (
    <Card {...cardStyles}>
      <CardContent sx={cardContentStyles}>
        <Typography variant="h5" sx={titleStyles}>
           Stelle eine Frage an die KI
        </Typography>

        <Box sx={{ display: "flex", gap: 2, mb: 3, flexDirection: { xs: 'column', sm: 'row' } }}>
          <TextField
            fullWidth
            multiline
            rows={4}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Stelle deine Frage hier ein..."
            variant="outlined"
            disabled={loading}
            sx={textFieldStyles}
          />
        </Box>

        <Button
          variant="contained"
          endIcon={<SendIcon />}
          onClick={askAI}
          disabled={loading || !prompt.trim()}
          fullWidth={true}
          sx={{
            mb: 2,
            ...buttonStyles,
            fontSize: buttonStyles.fontSize,
            padding: buttonStyles.padding,
            "&:hover": buttonStyles.hover,
            "&:disabled": buttonStyles.disabled,
          }}
        >
          {loading ? "Wird verarbeitet..." : "Fragen"}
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

        {chatResponses && (
          <Paper sx={outputPaperStyles}>
            <Typography variant="subtitle2" sx={responseHeaderStyles}>
               Antwort:
            </Typography>
            <Typography variant="body2" sx={responseTextStyles}>
              {chatResponses}
            </Typography>
          </Paper>
        )}
      </CardContent>
    </Card>
  )
}

export default ChatComponent
