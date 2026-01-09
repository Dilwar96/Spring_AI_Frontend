// Common theme styles to eliminate duplication across components

export const buttonStyles = {
  base: {
    background: "linear-gradient(135deg, #0891b2 0%, #f97316 100%)",
    textTransform: "none",
    fontWeight: 700,
    borderRadius: '12px',
    color: "#ffffff",
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: '0 4px 12px rgba(8, 145, 178, 0.3)',
  },
  hover: {
    background: "linear-gradient(135deg, #06b6d4 0%, #fb923c 100%)",
    boxShadow: '0 8px 20px rgba(8, 145, 178, 0.4)',
    transform: { xs: 'none', md: 'translateY(-2px)' },
  },
  disabled: {
    background: "linear-gradient(135deg, #0891b2 0%, #f97316 100%)",
    color: "#ffffff",
    opacity: 0.6,
  },
  fontSize: { xs: "0.9rem", md: "1rem" },
  padding: { xs: "10px 16px", md: "12px 28px" },
};

export const textFieldStyles = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '12px',
    fontSize: { xs: '0.9rem', md: '1rem' },
    backgroundColor: { xs: '#ffffff', md: '#ffffff' },
    border: '2px solid #e5e7eb',
    transition: 'all 0.3s ease',
    '&:hover': {
      borderColor: '#0891b2',
      boxShadow: '0 2px 8px rgba(8, 145, 178, 0.1)',
    },
    '&.Mui-focused': {
      borderColor: '#0891b2',
      boxShadow: '0 0 0 3px rgba(8, 145, 178, 0.1)',
    },
  },
  '& .MuiOutlinedInput-notchedOutline': {
    border: 'none',
  },
};

export const cardStyles = {
  elevation: 0,
  sx: {
    borderRadius: { xs: 2, md: 3 },
    overflow: 'hidden',
    border: '1px solid rgba(8, 145, 178, 0.1)',
  },
};

export const cardContentStyles = {
  p: { xs: 2, sm: 3, md: 4 },
};

export const outputPaperStyles = {
  p: { xs: 2, md: 3 },
  bgcolor: "#ecf9fb",
  borderRadius: 2,
  border: "2px solid #06b6d4",
  boxShadow: '0 4px 12px rgba(8, 145, 178, 0.1)',
};

export const titleStyles = {
  mb: 2,
  fontWeight: 700,
  fontSize: { xs: '1.1rem', sm: '1.3rem', md: '1.5rem' },
};

export const responseHeaderStyles = {
  fontWeight: 700,
  mb: 2,
  color: "#0891b2",
  fontSize: { xs: '1rem', md: '1.1rem' },
};

export const responseTextStyles = {
  whiteSpace: "pre-wrap",
  lineHeight: 1.8,
  color: "#0f172a",
  fontSize: { xs: '0.9rem', md: '0.95rem' },
};
