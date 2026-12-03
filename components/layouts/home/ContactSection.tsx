import OptimizedImage from "@/components/widgets/common/OptimizedImage";
import contactImage from "@/home/contact_table.webp";
import { Box, Container, Grid } from "@mui/material";
import ContactForm from "./components/Contact-Form";
const ContactSection = () => {
  return (
    <Box sx={{ py: 10 }}>
      <Container maxWidth="lg">
        <Grid container spacing={10}>
          <Grid size={{ lg: 6, xs: 12 }} data-aos="fade-up">
            <ContactForm />
          </Grid>
          <Grid size={{ lg: 6, xs: 12 }} data-aos="fade-down">
            {/* <Typography
              sx={{
                color: COLORS.LABEL_COLOR,
                fontFamily: adelle.style.fontFamily,
                fontSize: { lg: 16, xs: 14 },
                fontWeight: 400,
                lineHeight: "26px",
              }}
            >
            </Typography> */}

            <Box sx={{ mt: 3, position: "relative" }}>
              <OptimizedImage
                src={contactImage}
                alt="Slater Matsil office"
                sizes="(max-width: 900px) 100vw, 50vw"
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "20px",
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default ContactSection;
