"use client"; // `chakra.a` (style factory) only resolves in client components

import { Box, chakra, Flex, Text } from "@chakra-ui/react";
import { socialLinks } from "./socialLinks";

const Footer = () => {
  return (
    <Box
      as="footer"
      position="relative"
      px="1.25rem"
      pt="10"
      pb="calc(2.5rem + env(safe-area-inset-bottom))"
      textAlign="center"
    >
      {/* soft gradient divider */}
      <Box
        aria-hidden
        position="absolute"
        top="0"
        left="50%"
        transform="translateX(-50%)"
        w="min(1200px, 90%)"
        h="1px"
        bg="linear-gradient(90deg, transparent, {colors.accent.border}, transparent)"
      />

      <Flex as="ul" justify="center" gap="3" mb="5" listStyleType="none">
        {socialLinks.map(({ label, href, icon: Icon, external }) => (
          <li key={label}>
            <chakra.a
              href={href}
              aria-label={external ? `${label} (opens in a new tab)` : label}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              display="grid"
              placeItems="center"
              w="48px"
              h="48px"
              borderRadius="full"
              fontSize="20px"
              color="accent.fg"
              bg="surface.card"
              border="1px solid"
              borderColor="line.subtle"
              boxShadow="elev.sm"
              transition="transform 0.2s ease, background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease"
              _hover={{ bg: "accent.solid", color: "accent.contrast", borderColor: "accent.solid", transform: "translateY(-3px)", boxShadow: "elev.md" }}
            >
              <Icon aria-hidden />
            </chakra.a>
          </li>
        ))}
      </Flex>

      <Text textStyle="label" fontWeight="500" color="text.muted" fontSize="16px">
        Develop and Design by Edijoy Lejas @2026
      </Text>
      <Text textStyle="label" fontWeight="500" color="text.subtle" fontSize="14px" mt="1">
        Built using Next js and Chakra UI
      </Text>
    </Box>
  );
};

export default Footer;
