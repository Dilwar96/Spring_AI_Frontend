import { useState } from 'react'
import './App.css'
import ImageGenerator from './components/ImageGenerator'
import ChatComponent from './components/ChatComponent'
import RecipeGenerator from './components/RecipeGenerator'
import { Container, Box, Tabs, Tab, AppBar, Toolbar, Typography } from '@mui/material'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import ImageIcon from '@mui/icons-material/Image'
import ChatIcon from '@mui/icons-material/Chat'
import RestaurantIcon from '@mui/icons-material/Restaurant'

const theme = createTheme({
  palette: {
    primary: {
      main: '#0891b2',
      light: '#06b6d4',
      dark: '#0e7490',
    },
    secondary: {
      main: '#f97316',
      light: '#fb923c',
      dark: '#ea580c',
    },
    background: {
      default: '#f8fafc',
      paper: '#ffffff',
    },
    text: {
      primary: '#0f172a',
      secondary: '#475569',
    },
    success: {
      main: '#10b981',
    },
    error: {
      main: '#ef4444',
    },
  },
  typography: {
    fontFamily: '"Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
    h1: {
      fontWeight: 800,
      fontSize: '2.5rem',
      color: '#0f172a',
      letterSpacing: '-0.02em',
    },
    h5: {
      fontWeight: 700,
      fontSize: '1.5rem',
      color: '#0f172a',
      letterSpacing: '-0.01em',
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '16px',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          border: '1px solid rgba(8, 145, 178, 0.1)',
          '&:hover': {
            boxShadow: '0 20px 40px rgba(8, 145, 178, 0.15)',
            transform: 'translateY(-4px)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '12px',
            transition: 'all 0.3s ease',
            '&:hover fieldset': {
              borderColor: '#0891b2',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#0891b2',
              borderWidth: '2px',
              boxShadow: '0 0 0 3px rgba(8, 145, 178, 0.1)',
            },
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          transition: 'all 0.3s ease',
        },
      },
    },
  },
})

function App() {
  const [activeTab, setActiveTab] = useState(0)

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue)
  }

  const tabs = [
    { label: 'Image Generator', icon: <ImageIcon /> },
    { label: 'Ask AI', icon: <ChatIcon /> },
    { label: 'Recipe Generator', icon: <RestaurantIcon /> },
  ]

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ bgcolor: '#f8fafc', minHeight: '100vh' }}>
        <AppBar position="static" sx={{ 
          background: 'linear-gradient(135deg, #0891b2 0%, #f97316 100%)', 
          boxShadow: '0 10px 30px rgba(8, 145, 178, 0.2)',
          backdropFilter: 'blur(10px)',
        }}>
          <Toolbar sx={{ py: { xs: 1, md: 2 } }}>
            <Typography variant="h5" sx={{ 
              fontWeight: 800, 
              flexGrow: 1, 
              color: '#ffffff', 
              fontSize: { xs: '1.3rem', sm: '1.5rem', md: '1.8rem' }
            }}>
              ✨ SpringAI
            </Typography>
          </Toolbar>
        </AppBar>

        <Container maxWidth="lg" sx={{ py: { xs: 2, sm: 3, md: 5 } }}>
          <Box sx={{ borderBottom: 2, borderColor: 'divider', mb: { xs: 2, md: 4 }, overflowX: 'auto' }}>
            <Tabs 
              value={activeTab} 
              onChange={handleTabChange}
              aria-label="navigation tabs"
              sx={{
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontSize: { xs: '0.75rem', sm: '0.9rem', md: '1.05rem' },
                  fontWeight: 600,
                  minWidth: { xs: 140, sm: 160, md: 200 },
                  transition: 'all 0.3s ease',
                  color: '#475569',
                  py: { xs: 1, md: 1.5 },
                  px: { xs: 1, md: 2 },
                  '&.Mui-selected': {
                    color: '#0891b2',
                  },
                  '&:hover': {
                    color: '#0891b2',
                    backgroundColor: 'rgba(8, 145, 178, 0.05)',
                  },
                },
                '& .MuiTabs-indicator': {
                  background: 'linear-gradient(90deg, #0891b2 0%, #f97316 100%)',
                  height: '3px',
                  borderRadius: '2px',
                },
              }}
            >
              {tabs.map((tab, index) => (
                <Tab key={index} label={tab.label} icon={tab.icon} iconPosition="start" />
              ))}
            </Tabs>
          </Box>

          <Box sx={{ animation: 'fadeIn 0.5s ease' }}>
            {activeTab === 0 && <ImageGenerator />}
            {activeTab === 1 && <ChatComponent />}
            {activeTab === 2 && <RecipeGenerator />}
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  )
}

export default App
